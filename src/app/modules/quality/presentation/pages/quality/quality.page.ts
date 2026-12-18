import { ChangeDetectionStrategy, Component, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetQualityPageUseCase } from '../../../application/use-cases/get-quality-page.use-case';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/**
 * "Our Quality Standards" (/quality): clasificación (tabla), control diario, recorrido del campo a Quito,
 * cadena de frío, trazabilidad, certificaciones y llamado a cotizar.
 */
@Component({
  selector: 'app-quality-page',
  host: { id: 'quality-page', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quality.page.html',
})
export class QualityPage {
  private readonly getContent = inject(GetQualityPageUseCase);
  protected readonly content = resource({ loader: () => this.getContent.execute() });
}
