import { describe, expect, it } from 'vitest';
import { LegalDocumentKind, LegalDocumentSource } from '../../domain/models/legal-document';
import { LegalDocumentRepository } from '../../domain/ports/legal-document.repository';
import { GetLegalDocumentUseCase } from './get-legal-document.use-case';

class Fake extends LegalDocumentRepository {
  constructor(private readonly result: LegalDocumentSource | Error) {
    super();
  }
  get(_kind: LegalDocumentKind) {
    return this.result instanceof Error ? Promise.reject(this.result) : Promise.resolve(this.result);
  }
}
const source = (title: string): LegalDocumentSource => ({ title, subtitle: 's', lastUpdated: '2026-12-14', sections: [{ title: 'A', body: 'x' }] });

describe('GetLegalDocumentUseCase', () => {
  it('usa el documento editado en el admin', async () => {
    const doc = await new GetLegalDocumentUseCase(new Fake(source('Editado')), new Fake(source('Diseño'))).execute('privacy-policy');
    expect(doc.banner).toEqual({ title: 'Editado', subtitle: 's', image: 'images/page-banner.jpg' });
    expect(doc.sections[0].blocks).toEqual([{ kind: 'paragraph', lines: [[{ text: 'x' }]] }]);
  });

  it('si el backend falla, usa el del diseño', async () => {
    const doc = await new GetLegalDocumentUseCase(new Fake(new Error('sin conexión')), new Fake(source('Diseño'))).execute('terms-of-use');
    expect(doc.banner.title).toBe('Diseño');
  });
});
