import { describe, expect, it } from 'vitest';
import { slugify } from '@shared/utils/slugify';
import { toLegalDocument } from '../../domain/models/legal-document';
import { StaticLegalDocumentRepository } from './static-legal-document.repository';

describe('StaticLegalDocumentRepository', () => {
  it('la política de privacidad trae las 15 secciones del diseño, con ids únicos y sin bloques vacíos', async () => {
    const doc = toLegalDocument(await new StaticLegalDocumentRepository().get('privacy-policy'));
    expect(doc.sections).toHaveLength(15);
    const ids = doc.sections.map((s) => slugify(s.title));
    expect(new Set(ids).size).toBe(ids.length);
    for (const section of doc.sections) expect(section.blocks.length).toBeGreaterThan(0);
    expect(doc.sections[3].blocks.map((b) => b.kind)).toEqual(['paragraph', 'list', 'paragraph']);
  });

  it('los términos de uso traen las 13 secciones y enlazan a la política de privacidad y a contacto', async () => {
    const doc = toLegalDocument(await new StaticLegalDocumentRepository().get('terms-of-use'));
    expect(doc.sections).toHaveLength(13);
    const links = doc.sections
      .flatMap((s) => s.blocks)
      .flatMap((b) => (b.kind === 'paragraph' ? b.lines : b.items))
      .flatMap((line) => line.flatMap((t) => (t.href ? [t.href] : [])));
    expect(links).toEqual(['/privacy-policy', '/contact']);
    // El diseño traía "from the6. Acceptable Use website": se corrigió.
    expect(JSON.stringify(doc)).not.toContain('the6.');
  });
});
