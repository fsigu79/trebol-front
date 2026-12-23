import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { CATALOG_PATH, type ProductsMenuSection } from '@modules/catalog/domain/models/products-menu';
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
  imports: [RouterLink, RouterLinkActive, Logo, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class Header {
  protected readonly nav: readonly NavItem[] = SITE.nav;
  protected readonly open = signal(false);
  /**
   * Columnas del menú "Products" (secciones con sus categorías). Vacío mientras carga o si no hay
   * secciones: Products queda como enlace simple a Shop all.
   */
  readonly productsMenu = input<ProductsMenuSection[]>([]);
  /** Productos en la lista de cotización (globo sobre el ícono). */
  readonly quoteCount = input(0);
  /** Buscador abierto (lo dibuja la app, debajo del header). */
  readonly searchOpen = input(false);
  readonly searchToggle = output<void>();
  protected readonly submenuOpen = signal(false);

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  protected readonly catalogPath = CATALOG_PATH;
  /** En "All Products" y en el detalle de un producto (/shop-all/<slug>), "Products" queda resaltado. */
  protected readonly onCatalog = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return path === CATALOG_PATH || path.startsWith(`${CATALOG_PATH}/`);
  });

  /** Enlace "Products" del nav, para devolverle el foco al cerrar con Escape. */
  protected readonly productsTrigger = viewChild<ElementRef<HTMLElement>>('trigger');
  private closeTimer: ReturnType<typeof setTimeout> | undefined;

  protected openMenu(): void {
    clearTimeout(this.closeTimer);
    this.submenuOpen.set(true);
  }

  /** Espera un poco antes de cerrar: entre "Products" y el panel hay un espacio que el mouse cruza. */
  protected closeMenuSoon(): void {
    clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => this.submenuOpen.set(false), 150);
  }

  /** Cierra el menú al elegir un enlace (la navegación la hace el routerLink). */
  protected closeMenu(): void {
    clearTimeout(this.closeTimer);
    this.submenuOpen.set(false);
  }

  protected closeSubmenu(trigger: HTMLElement | ElementRef<HTMLElement> | undefined): void {
    if (!this.submenuOpen()) return;
    this.closeMenu();
    (trigger instanceof ElementRef ? trigger.nativeElement : trigger)?.focus();
  }

  /** En pantallas táctiles no hay "mouse fuera": se cierra al tocar cualquier otra parte. */
  protected closeOnOutsideClick(event: MouseEvent): void {
    if (this.submenuOpen() && !this.insideMenu(event.target as Node)) this.closeMenu();
  }

  /** Al salir con Tab de "Products" y su panel, se cierra. */
  protected closeIfFocusLeaves(event: FocusEvent): void {
    if (!this.insideMenu(event.relatedTarget as Node | null)) this.closeMenu();
  }

  private insideMenu(node: Node | null): boolean {
    if (!node) return false;
    return ['header-nav-item-products', 'header-products-menu'].some((id) =>
      document.getElementById(id)?.contains(node),
    );
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }
}
