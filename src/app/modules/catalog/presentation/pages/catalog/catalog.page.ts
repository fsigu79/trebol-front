import { ChangeDetectionStrategy, Component, computed, effect, inject, resource, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { map } from 'rxjs';
import { QuoteListStore } from '@modules/quote/presentation/quote-list.store';
import { GetCatalogUseCase } from '../../../application/use-cases/get-catalog.use-case';
import { GetCatalogBannerUseCase } from '../../../application/use-cases/get-catalog-banner.use-case';
import { DEFAULT_CATALOG_BANNER } from '../../../domain/models/catalog-banner';
import { productPath } from '../../../domain/models/product-detail';
import {
  CATALOG_SORTS,
  CatalogProduct,
  CatalogQuery,
  CatalogSort,
  buildCatalogPage,
  pageWindow,
  parseCatalogQuery,
  toQueryParams,
} from '../../../domain/models/catalog';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/**
 * "All Products": catálogo con categorías, filtros de color y largo, orden y paginación.
 * El estado vive en la URL (se puede compartir y el botón atrás funciona); los productos se piden una vez.
 */
@Component({
  selector: 'app-catalog-page',
  host: { id: 'catalog-page', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog.page.html',
})
export class CatalogPage {
  private readonly getCatalog = inject(GetCatalogUseCase);
  private readonly getBanner = inject(GetCatalogBannerUseCase);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  protected readonly sorts = CATALOG_SORTS;
  protected readonly defaultBanner = DEFAULT_CATALOG_BANNER;
  protected readonly productPath = productPath;
  protected readonly quote = inject(QuoteListStore);
  protected readonly skeletonCards = Array.from({ length: 8 }, (_, i) => i);

  protected readonly data = resource({ loader: () => this.getCatalog.execute() });
  /** Banner editado en el admin; mientras carga, solo el fondo (sin mostrar antes la foto por defecto). */
  protected readonly banner = resource({ loader: () => this.getBanner.execute() });

  protected readonly query = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(
      map((p) => parseCatalogQuery(Object.fromEntries(p.keys.map((k) => [k, p.get(k)])))),
    ),
    { requireSync: true },
  );

  protected readonly page = computed(() => {
    const data = this.data.value();
    return data ? buildCatalogPage(data.products, data.categories, this.query()) : null;
  });

  protected readonly pages = computed(() => {
    const p = this.page();
    return p ? pageWindow(p.page, p.pageCount) : [];
  });

  /** Categorías visibles antes de "Show more". */
  protected readonly categoryLimit = 8;
  protected readonly showAllCategories = signal(false);

  /** Las primeras 8 y, plegada la lista, también la elegida si queda abajo. */
  protected readonly visibleCategories = computed(() => {
    const categories = this.page()?.categories ?? [];
    if (this.showAllCategories()) return categories;
    return categories.filter((c, i) => i < this.categoryLimit || c.selected);
  });

  /** Colores visibles antes de "Show more" (el diseño reserva ese espacio). */
  protected readonly colorLimit = 7;
  protected readonly showAllColors = signal(false);

  /** Los primeros 7 (más productos primero) y, plegada la lista, también los elegidos que quedan abajo. */
  protected readonly visibleColors = computed(() => {
    const colors = this.page()?.colors ?? [];
    if (this.showAllColors()) return colors;
    return colors.filter((c, i) => i < this.colorLimit || c.selected);
  });

  /** Filtros en móvil: cerrados al entrar. */
  protected readonly filtersOpen = signal(false);

  protected readonly activeFilterCount = computed(() => {
    const q = this.query();
    return (q.category || q.section ? 1 : 0) + q.colors.length + q.lengths.length;
  });

  /** Título: la búsqueda, la categoría o sección elegida, o el del banner ("All Products" por defecto). */
  protected readonly heading = computed(() => {
    const search = this.page()?.search;
    return search
      ? `Results for “${search}”`
      : (this.page()?.categoryName ?? this.banner.value()?.title ?? DEFAULT_CATALOG_BANNER.title);
  });

  constructor() {
    effect(() => this.title.setTitle(`${this.heading()} | Trebol Roses`));
  }

  protected categoryQuery(slug: string | null): Record<string, string | null> {
    // Elegir (o quitar) una categoría deja de filtrar por la sección del menú.
    return toQueryParams({ ...this.query(), category: slug, section: null, page: 1 });
  }

  protected pageQuery(page: number): Record<string, string | null> {
    return toQueryParams({ ...this.query(), page });
  }

  protected toggleColor(slug: string): void {
    const colors = this.query().colors;
    this.update({ colors: colors.includes(slug) ? colors.filter((c) => c !== slug) : [...colors, slug] });
  }

  protected toggleLength(slug: string): void {
    const lengths = this.query().lengths;
    this.update({ lengths: lengths.includes(slug) ? lengths.filter((l) => l !== slug) : [...lengths, slug] });
  }

  protected setSort(value: string): void {
    this.update({ sort: value as CatalogSort });
  }

  protected clearFilters(): void {
    this.update({ category: null, section: null, colors: [], lengths: [] });
  }

  protected clearSearch(): void {
    this.update({ search: '' });
  }

  /** Cambia filtros u orden: vuelve a la página 1, sin crear una entrada nueva por cada clic. */
  private update(change: Partial<CatalogQuery>): void {
    void this.router.navigate([], {
      queryParams: toQueryParams({ ...this.query(), ...change, page: 1 }),
      replaceUrl: true,
    });
  }

  protected goToTop(): void {
    document.getElementById('catalog-results')?.scrollIntoView();
  }

  /** Colores claros (White, Yellow…) llevan borde para verse sobre el fondo blanco, como en el diseño. */
  protected isLight(hex: string): boolean {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return false;
    const n = Number.parseInt(m[1], 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 230;
  }

  protected toggleQuote(product: CatalogProduct): void {
    this.quote.toggle({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.imageUrl,
      category: product.category?.name ?? null,
    });
  }

  protected retry(): void {
    this.data.reload();
  }
}
