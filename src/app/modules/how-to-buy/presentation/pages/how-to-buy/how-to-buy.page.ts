import { ChangeDetectionStrategy, Component, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetHowToBuyPageUseCase } from '../../../application/use-cases/get-how-to-buy-page.use-case';

/** "How to Buy" (/how-to-buy): los dos caminos de compra, flete y llamado a cotizar. */
@Component({
  selector: 'app-how-to-buy-page',
  host: { id: 'how-to-buy-page', class: 'block' },
  imports: [RouterLink, SlugPipe, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './how-to-buy.page.html',
})
export class HowToBuyPage {
  private readonly getContent = inject(GetHowToBuyPageUseCase);
  protected readonly content = resource({ loader: () => this.getContent.execute() });
}
