import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { CATALOG_PATH, type ProductsMenuLink } from '@modules/catalog/domain/models/products-menu';
import { SITE, SiteLink } from '@core/config/site.config';
import { SlugPipe } from '../pipes/slug.pipe';
import { Logo } from '../logo/logo';

interface NavItem extends SiteLink {
  /** Muestra un submenú en lugar de un enlace simple. */
  submenu?: 'products';
}

@Component({
  selector: 'app-header',
  host: { id: 'header', class: 'sticky top-0 z-50 block', '(document:click)': 'closeOnOutsideClick($event)' },
  imports: [RouterLink, Logo, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class Header {
  protected readonly nav: readonly NavItem[] = SITE.nav;
  protected readonly open = signal(false);
  /** "All Products" y las categorías activas; vacío mientras carga (Products queda como enlace simple). */
  readonly productsMenu = input<ProductsMenuLink[]>([]);
  protected readonly submenuOpen = signal(false);

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  /** En la página "All Products" (con o sin filtros), "Products" queda resaltado. */
  protected readonly catalogPath = CATALOG_PATH;
  protected readonly onCatalog = computed(() => this.url().split(/[?#]/)[0] === CATALOG_PATH);

  protected closeSubmenu(trigger: HTMLElement): void {
    if (!this.submenuOpen()) return;
    this.submenuOpen.set(false);
    trigger.focus();
  }

  /** En pantallas táctiles no hay "mouse fuera": se cierra al tocar cualquier otra parte. */
  protected closeOnOutsideClick(event: MouseEvent): void {
    if (!this.submenuOpen()) return;
    const item = document.getElementById('header-nav-item-products');
    if (!item?.contains(event.target as Node)) this.submenuOpen.set(false);
  }

  /** Al salir con Tab del submenú, se cierra. */
  protected closeIfFocusLeaves(event: FocusEvent): void {
    const item = event.currentTarget as HTMLElement;
    if (!item.contains(event.relatedTarget as Node | null)) this.submenuOpen.set(false);
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }
}
