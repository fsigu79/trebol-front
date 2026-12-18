import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, model, resource, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetCatalogUseCase } from '../../../application/use-cases/get-catalog.use-case';
import { CATALOG_PATH } from '../../../domain/models/products-menu';
import { productPath } from '../../../domain/models/product-detail';
import { SEARCH_MAX_LENGTH, normalizeSearch, relatedSearches, searchProducts } from '../../../domain/models/search';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/** Productos que se muestran en el panel (el resto, con "View all N results"). */
const PREVIEW = 5;
/** Botón del header que abre el panel (para devolverle el foco y no cerrarlo con su propio clic). */
const TRIGGER_ID = 'header-search-button';

/**
 * Buscador desplegable bajo el header: búsquedas relacionadas a la izquierda y los primeros productos a la derecha.
 * Busca mientras se escribe, sin llamar al backend por cada letra (el catálogo se pide una vez, al abrir).
 * Enter o "View all" llevan a /shop-all?q=…
 */
@Component({
  selector: 'app-search-panel',
  host: {
    id: 'search-panel',
    class: 'contents',
    '(document:click)': 'closeOnOutsideClick($event)',
    '(document:keydown.escape)': 'closeAndFocusTrigger()',
  },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search-panel.html',
})
export class SearchPanel {
  private readonly getCatalog = inject(GetCatalogUseCase);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly open = model(false);

  protected readonly maxLength = SEARCH_MAX_LENGTH;
  protected readonly catalogPath = CATALOG_PATH;
  protected readonly productPath = productPath;
  protected readonly skeleton = Array.from({ length: PREVIEW }, (_, i) => i);
  protected readonly text = signal('');

  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');

  /** El catálogo se pide la primera vez que se abre (y no antes). */
  private readonly wanted = signal(false);
  protected readonly catalog = resource({
    params: () => (this.wanted() ? true : undefined),
    loader: () => this.getCatalog.execute(),
  });

  protected readonly query = computed(() => normalizeSearch(this.text()));
  protected readonly results = computed(() => {
    const products = this.catalog.value()?.products ?? [];
    if (!this.query()) return products.filter((p) => p.isBestSeller).concat(products.filter((p) => !p.isBestSeller));
    return searchProducts(products, this.text());
  });
  protected readonly preview = computed(() => this.results().slice(0, PREVIEW));
  protected readonly related = computed(() => relatedSearches(this.catalog.value()?.products ?? [], this.text()));

  constructor() {
    effect(() => {
      if (!this.open()) return;
      this.wanted.set(true);
      setTimeout(() => this.input()?.nativeElement.focus());
    });
    // Al ir a otra página (un resultado, "View all"…), se cierra.
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }

  protected onInput(value: string): void {
    this.text.set(value);
  }

  protected useSuggestion(label: string): void {
    this.text.set(label);
    this.input()?.nativeElement.focus();
  }

  protected clear(): void {
    this.text.set('');
    this.input()?.nativeElement.focus();
  }

  /** Enter: todos los resultados en el catálogo. */
  protected submit(): void {
    const q = this.text().replace(/\s+/g, ' ').trim();
    void this.router.navigate([CATALOG_PATH], { queryParams: q ? { q } : {} });
    this.open.set(false);
  }

  protected viewAllQuery(): Record<string, string> | null {
    const q = this.text().replace(/\s+/g, ' ').trim();
    return this.query() ? { q } : null;
  }

  protected retry(): void {
    this.catalog.reload();
  }

  protected closeAndFocusTrigger(): void {
    if (!this.open()) return;
    this.open.set(false);
    document.getElementById(TRIGGER_ID)?.focus();
  }

  protected closeOnOutsideClick(event: MouseEvent): void {
    if (!this.open()) return;
    const target = event.target as Node;
    const panel = this.host.nativeElement.querySelector('#search-panel-dropdown');
    if (panel?.contains(target) || document.getElementById(TRIGGER_ID)?.contains(target)) return;
    this.open.set(false);
  }
}
