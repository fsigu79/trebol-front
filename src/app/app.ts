import { ChangeDetectionStrategy, Component, DestroyRef, inject, resource, signal } from '@angular/core';
import { GetProductsMenuUseCase } from '@modules/catalog/application/use-cases/get-products-menu.use-case';
import { NavigationCancel, NavigationEnd, NavigationError, Router, RouterOutlet } from '@angular/router';
import { Footer } from '@shared/ui/footer/footer';
import { Header } from '@shared/ui/header/header';
import { PageSkeleton } from '@shared/ui/page-skeleton/page-skeleton';
import { SearchPanel } from '@modules/catalog/presentation/components/search-panel/search-panel';
import { QuoteListStore } from '@modules/quote/presentation/quote-list.store';

@Component({
  selector: 'app-root',
  // Al menos el alto de la pantalla y el contenido ocupa lo libre: el footer siempre queda abajo,
  // aunque la página esté cargando o sea corta.
  host: { id: 'app-root', class: 'flex min-h-dvh flex-col' },
  imports: [RouterOutlet, Header, Footer, SearchPanel, PageSkeleton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header
      [productsMenu]="productsMenu.value() ?? []"
      [quoteCount]="quote.count()"
      [searchOpen]="searchOpen()"
      (searchToggle)="searchOpen.set(!searchOpen())"
    />
    <!-- El buscador se descarga la primera vez que se abre (no pesa en la carga inicial). -->
    @defer (when searchOpen()) {
      <app-search-panel [(open)]="searchOpen" />
    }
    <main id="app-main" class="flex-1">
      <!-- Mientras se descarga el código de la primera página -->
      @if (!firstPageReady()) {
        <app-page-skeleton />
      }
      <router-outlet />
    </main>
    <app-footer />
  `,
})
export class App {
  private readonly getProductsMenu = inject(GetProductsMenuUseCase);
  protected readonly quote = inject(QuoteListStore);
  protected readonly searchOpen = signal(false);
  /** La primera página ya se mostró (o la navegación terminó de otro modo). */
  protected readonly firstPageReady = signal(false);

  /** Submenú "Products" del header: "All Products" y las categorías activas del admin. */
  protected readonly productsMenu = resource({ loader: () => this.getProductsMenu.execute() });

  constructor() {
    // Al cambiar de página se empieza arriba. No al cambiar solo filtros/orden (query) ni con un ancla,
    // que el router ya lleva a su sección.
    const router = inject(Router);
    const pathOf = (url: string) => url.split(/[?#]/)[0];
    let path = pathOf(router.url);
    const sub = router.events.subscribe((e) => {
      if (e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError) {
        this.firstPageReady.set(true);
      }
      if (!(e instanceof NavigationEnd)) return;
      const next = pathOf(e.urlAfterRedirects);
      if (next !== path && !e.urlAfterRedirects.includes('#')) window.scrollTo({ top: 0, behavior: 'instant' });
      path = next;
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}
