import { ChangeDetectionStrategy, Component, inject, resource, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetFarmPageUseCase } from '../../../application/use-cases/get-farm-page.use-case';
import { safeExternalUrl } from '../../../domain/models/farm-page';

/** "Our Farm" (/our-farm): cifras, historia, pilares, diferenciales (acordeón), videos y llamado a cotizar. */
@Component({
  selector: 'app-farm-page',
  host: { id: 'farm-page', class: 'block' },
  imports: [RouterLink, ImgFallback, ImgSkeleton, SlugPipe, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './farm.page.html',
})
export class FarmPage {
  private readonly getContent = inject(GetFarmPageUseCase);
  protected readonly content = resource({ loader: () => this.getContent.execute() });
  protected readonly safeUrl = safeExternalUrl;

  /** Acordeón: uno abierto a la vez (el primero, al entrar). null = todos cerrados. */
  protected readonly openItem = signal<number | null>(0);

  protected toggle(index: number): void {
    this.openItem.update((current) => (current === index ? null : index));
  }
}
