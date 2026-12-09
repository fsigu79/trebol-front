import { ChangeDetectionStrategy, Component, computed, effect, inject, resource, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { map } from 'rxjs';
import { GetCatalogUseCase } from '../../../application/use-cases/get-catalog.use-case';
import {
  CATALOG_SORTS,
  CatalogQuery,
  CatalogSort,
  buildCatalogPage,
  pageWindow,
  parseCatalogQuery,
  toQueryParams,
} from '../../../domain/models/catalog';

/**
 * "All Products": catálogo con categorías, filtros de color y largo, orden y paginación.
 * El estado vive en la URL (se puede compartir y el botón atrás funciona); los productos se piden una vez.
 */
@Component({
  selector: 'app-catalog-page',
  host: { id: 'catalog-page', class: 'block' },
  imports: [RouterLink, ImgFallback, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog.page.html',
})
export class CatalogPage {
  private readonly getCatalog = inject(GetCatalogUseCase);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  protected readonly sorts = CATALOG_SORTS;
  protected readonly skeletonCards = Array.from({ length: 8 }, (_, i) => i);

  protected readonly data = resource({ loader: () => this.getCatalog.execute() });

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
    return (q.category ? 1 : 0) + q.colors.length + q.lengths.length;
  });

  /** Título: la categoría elegida, o "All Products". */
  protected readonly heading = computed(() => this.page()?.categoryName ?? 'All Products');

  constructor() {
    effect(() => this.title.setTitle(`${this.heading()} | Trebol Roses`));
  }

  protected categoryQuery(slug: string | null): Record<string, string | null> {
    return toQueryParams({ ...this.query(), category: slug, page: 1 });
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
    this.update({ category: null, colors: [], lengths: [] });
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

  protected retry(): void {
    this.data.reload();
  }
}
