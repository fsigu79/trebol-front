import { describe, expect, it } from 'vitest';
import { LegalDocumentSource, formatLegalDate, parseLegalBody, pendingPlaceholders, toLegalDocument } from './legal-document';

const doc = (lastUpdated: string | null, body: string) =>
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
    expect(pendingPlaceholders(doc(null, 'Write to [privacy email].\n\n- Or [privacy email] again\n- [Contact](/contact)'))).toEqual([
      '[date]',
      '[privacy email]',
    ]);
  });
  it('vacío cuando todo está completo', () => {
    expect(pendingPlaceholders(doc('2026-12-14', 'Write to privacy@example.com.'))).toEqual([]);
  });
});

describe('formatLegalDate', () => {
  it('muestra la fecha AAAA-MM-DD en inglés, sin correrse un día por la zona horaria', () => {
    expect(formatLegalDate('2026-12-14')).toBe('December 14, 2026');
    expect(formatLegalDate('2026-01-01')).toBe('January 1, 2026');
    expect(doc('2026-12-14', 'x').lastUpdated).toBe('December 14, 2026');
  });
  it('sin fecha o con una inválida no muestra nada', () => {
    expect(formatLegalDate(null)).toBeNull();
    expect(formatLegalDate('2026-02-30')).toBeNull();
    expect(formatLegalDate('[date]')).toBeNull();
  });
});
