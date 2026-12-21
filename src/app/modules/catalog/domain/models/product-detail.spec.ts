import { describe, expect, it } from 'vitest';
import { descriptionParagraphs, productPath } from './product-detail';

describe('descriptionParagraphs', () => {
  it('separa por líneas en blanco y limpia espacios', () => {
    expect(descriptionParagraphs('Uno\n dos.\n\n\n  Tres  ')).toEqual(['Uno dos.', 'Tres']);
  });

  it('sin descripción no hay párrafos', () => {
    expect(descriptionParagraphs(null)).toEqual([]);
    expect(descriptionParagraphs('  \n\n ')).toEqual([]);
  });
});

describe('productPath', () => {
  it('va bajo el slug de su categoría', () => {
    expect(productPath({ slug: 'lavander-mix-box-rose', category: { name: 'Tinted Roses' } })).toBe('/tinted-roses/lavander-mix-box-rose');
    expect(productPath({ slug: 'gypsophila', category: { name: 'Flowers & Greenery' } })).toBe('/flowers-and-greenery/gypsophila');
  });

  it('sin categoría va bajo /shop-all', () => {
    expect(productPath({ slug: 'cupid-love', category: null })).toBe('/shop-all/cupid-love');
  });
});

