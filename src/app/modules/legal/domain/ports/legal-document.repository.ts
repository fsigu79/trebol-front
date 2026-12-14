import { LegalDocumentKind, LegalDocumentSource } from '../models/legal-document';

/** De dónde salen los textos legales: el backend (editados en el admin) o los del diseño. */
export abstract class LegalDocumentRepository {
  abstract get(kind: LegalDocumentKind): Promise<LegalDocumentSource>;
}
