import { describe, expect, it } from 'vitest';
import { LegalDocumentSource, parseLegalBody, pendingPlaceholders, toLegalDocument } from './legal-document';

const doc = (lastUpdated: string, body: string) =>
  toLegalDocument({ title: 'T', subtitle: '', lastUpdated, sections: [{ title: 'S', body }] } satisfies LegalDocumentSource);

describe('parseLegalBody', () => {
  it('separa párrafos por línea en blanco y respeta los saltos simples', () => {
    expect(parseLegalBody('Uno\ndos\n\n\nTres')).toEqual([
      { kind: 'paragraph', lines: [[{ text: 'Uno' }], [{ text: 'dos' }]] },
      { kind: 'paragraph', lines: [[{ text: 'Tres' }]] },
    ]);
  });

  it('un bloque de líneas con "- " es una lista', () => {
    expect(parseLegalBody('Intro:\n\n- a\n- b')).toEqual([
      { kind: 'paragraph', lines: [[{ text: 'Intro:' }]] },
      { kind: 'list', items: [[{ text: 'a' }], [{ text: 'b' }]] },
    ]);
  });

  it('convierte [texto](destino) en enlace y deja como texto los destinos no permitidos', () => {
    expect(parseLegalBody('See our [Privacy Policy](/privacy-policy). [x](javascript:alert(1))')).toEqual([
      {
        kind: 'paragraph',
        lines: [[{ text: 'See our ' }, { text: 'Privacy Policy', href: '/privacy-policy' }, { text: '. [x](javascript:alert(1))' }]],
      },
    ]);
  });
});

describe('pendingPlaceholders', () => {
  it('lista cada texto entre corchetes una sola vez, sin contar los enlaces', () => {
    expect(pendingPlaceholders(doc('[date]', 'Write to [privacy email].\n\n- Or [privacy email] again\n- [Contact](/contact)'))).toEqual([
      '[date]',
      '[privacy email]',
    ]);
  });
  it('vacío cuando todo está completo', () => {
    expect(pendingPlaceholders(doc('December 14, 2026', 'Write to privacy@example.com.'))).toEqual([]);
  });
});
