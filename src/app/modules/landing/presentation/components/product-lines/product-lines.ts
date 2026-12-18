import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { ProductLine, ProductLinesSection } from '../../../domain/models/landing-content';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

@Component({
  selector: 'app-product-lines',
  host: { id: 'product-lines', class: 'block' },
  imports: [MediaImg, ImgFallback, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-lines.html',
})
export class ProductLines {
  readonly data = input.required<ProductLinesSection>();

  /** Distribución del diseño: [alta] [2 apiladas] [alta]. */
  protected readonly columns = computed<ProductLine[][]>(() => {
    const [first, second, third, fourth, ...rest] = this.data().lines;
    return [[first], [second, third], [fourth], ...rest.map((l) => [l])].map((c) => c.filter(Boolean));
  });
}
