import { ChangeDetectionStrategy, Component, inject, input, resource } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetLegalDocumentUseCase } from '../../../application/use-cases/get-legal-document.use-case';
import { LegalDocumentKind } from '../../../domain/models/legal-document';

/** Página legal (/privacy-policy, /terms-of-use): banner, fecha de actualización y secciones numeradas. El documento lo dice la ruta (data.kind). */
@Component({
  selector: 'app-legal-page',
  host: { class: 'block', '[id]': "kind() + '-page'" },
  imports: [NgTemplateOutlet, RouterLink, SlugPipe, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './legal.page.html',
})
export class LegalPage {
  private readonly getDocument = inject(GetLegalDocumentUseCase);

  /** De la ruta (withComponentInputBinding). */
  readonly kind = input.required<LegalDocumentKind>();

  protected readonly document = resource({
    params: () => this.kind(),
    loader: ({ params }) => this.getDocument.execute(params),
  });
}
