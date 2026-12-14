import { LegalDocument, LegalDocumentKind, toLegalDocument } from '../../domain/models/legal-document';
import { LegalDocumentRepository } from '../../domain/ports/legal-document.repository';

/** El documento editado en el admin; si el backend no responde, el del diseño. */
export class GetLegalDocumentUseCase {
  constructor(
    private readonly managed: LegalDocumentRepository,
    private readonly fallback: LegalDocumentRepository,
  ) {}

  async execute(kind: LegalDocumentKind): Promise<LegalDocument> {
    const source = await this.managed.get(kind).catch(() => this.fallback.get(kind));
    return toLegalDocument(source);
  }
}
