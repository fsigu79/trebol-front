import { ChangeDetectionStrategy, Component, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetFaqPageUseCase } from '../../../application/use-cases/get-faq-page.use-case';

/** "Frequently Asked Questions" (/faq): preguntas agrupadas por tema y llamado a contactar a ventas. */
@Component({
  selector: 'app-faq-page',
  host: { id: 'faq-page', class: 'block' },
  imports: [RouterLink, SlugPipe, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq.page.html',
})
export class FaqPage {
  private readonly getContent = inject(GetFaqPageUseCase);
  protected readonly content = resource({ loader: () => this.getContent.execute() });
}
