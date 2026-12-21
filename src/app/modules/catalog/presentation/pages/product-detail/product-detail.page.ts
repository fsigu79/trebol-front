import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, resource, signal, viewChildren } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { QuoteListStore } from '@modules/quote/presentation/quote-list.store';
import { NotFound } from '@shared/ui/not-found/not-found';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { slugify } from '@shared/utils/slugify';
import { GetProductDetailUseCase } from '../../../application/use-cases/get-product-detail.use-case';
import { CATALOG_PATH } from '../../../domain/models/products-menu';
import { descriptionParagraphs, productPath } from '../../../domain/models/product-detail';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/**
 * Detalle de un producto: /:category/:slug (p. ej. /tinted-roses/lavander-mix-box-rose; sin categoría, /shop-all/:slug). Galería con miniaturas, colores, largos y cajas en que se
 * ofrece, tabla de detalles y "Add to Quote".
 */
@Component({
  selector: 'app-product-detail-page',
  host: { id: 'product-detail-page', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe, NotFound],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail.page.html',
})
export class ProductDetailPage {
  private readonly getDetail = inject(GetProductDetailUseCase);
  private readonly title = inject(Title);

  private readonly router = inject(Router);

  /** Parámetros de la ruta (withComponentInputBinding). */
  readonly category = input.required<string>();
  readonly slug = input.required<string>();

  protected readonly catalogPath = CATALOG_PATH;
  protected readonly quote = inject(QuoteListStore);
  protected readonly product = resource({
    params: () => this.slug(),
    loader: ({ params }) => this.getDetail.execute(params),
  });

  protected readonly paragraphs = computed(() => descriptionParagraphs(this.product.value()?.description ?? null));
  protected readonly longParagraphs = computed(() =>
    descriptionParagraphs(this.product.value()?.longDescription ?? null),
  );
  protected readonly categoryQuery = computed(() => {
    const category = this.product.value()?.category;
    return category ? { category: slugify(category.name) } : null;
  });

  /** Foto elegida en la galería. */
  protected readonly selected = signal(0);
  private readonly thumbs = viewChildren<ElementRef<HTMLElement>>('thumb');

  constructor() {
    // Producto nuevo: vuelve a la primera foto.
    effect(() => {
      this.slug();
      this.selected.set(0);
    });
    effect(() => {
      const value = this.product.value();
      if (value) {
        this.title.setTitle(`${value.name} | Trebol Roses`);
        // Con otra categoría en la URL (o la vieja, si se movió de categoría) se corrige a la de verdad.
        const canonical = productPath(value);
        if (canonical !== `/${this.category()}/${this.slug()}`) {
          void this.router.navigateByUrl(canonical, { replaceUrl: true });
        }
      }
      else if (value === null) this.title.setTitle('Product not found | Trebol Roses');
    });
  }

  protected select(index: number): void {
    const count = this.product.value()?.images.length ?? 0;
    if (index < 0 || index >= count) return;
    this.selected.set(index);
    this.thumbs()[index]?.nativeElement.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }

  /** Agrega a la lista de cotización (o la quita si ya está). */
  protected toggleQuote(): void {
    const p = this.product.value();
    if (!p) return;
    this.quote.toggle({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      imageUrl: p.images[0]?.url ?? '',
      category: p.category?.name ?? null,
    });
  }

  protected retry(): void {
    this.product.reload();
  }
}
