import { ChangeDetectionStrategy, Component, DestroyRef, inject, resource, signal } from '@angular/core';
import { GetProductsMenuUseCase } from '@modules/catalog/application/use-cases/get-products-menu.use-case';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Footer } from '@shared/ui/footer/footer';
import { Header } from '@shared/ui/header/header';
import { SearchPanel } from '@modules/catalog/presentation/components/search-panel/search-panel';
import { QuoteListStore } from '@modules/quote/presentation/quote-list.store';

@Component({
  selector: 'app-root',
  host: { id: 'app-root' },
  imports: [RouterOutlet, Header, Footer, SearchPanel],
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
    <main id="app-main"><router-outlet /></main>
    <app-footer />
  `,
})
export class App {
  private readonly getProductsMenu = inject(GetProductsMenuUseCase);
  protected readonly quote = inject(QuoteListStore);
  protected readonly searchOpen = signal(false);

  /** Submenú "Products" del header: "All Products" y las categorías activas del admin. */
  protected readonly productsMenu = resource({ loader: () => this.getProductsMenu.execute() });

  constructor() {
    // Al cambiar de página se empieza arriba. No al cambiar solo filtros/orden (query) ni con un ancla,
    // que el router ya lleva a su sección.
    const router = inject(Router);
    const pathOf = (url: string) => url.split(/[?#]/)[0];
    let path = pathOf(router.url);
    const sub = router.events.subscribe((e) => {
      if (!(e instanceof NavigationEnd)) return;
      const next = pathOf(e.urlAfterRedirects);
      if (next !== path && !e.urlAfterRedirects.includes('#')) window.scrollTo({ top: 0, behavior: 'instant' });
      path = next;
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}
