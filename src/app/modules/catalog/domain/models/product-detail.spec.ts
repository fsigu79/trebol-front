import { describe, expect, it } from 'vitest';
import { bunchesLabel, descriptionParagraphs, productPath } from './product-detail';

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

describe('bunchesLabel', () => {
  const box = { boxTypeId: 'qb', name: 'QB 90CM', detail: 'Quarter box', stemsPerBox: 350 };

  it('número de bunches y tallos por bunch', () => {
    expect(bunchesLabel({ ...box, stemsPerBunch: 25 })).toEqual(['14 bunches', '25 stems per bunch']);
    expect(bunchesLabel({ ...box, stemsPerBox: 25, stemsPerBunch: 25 })).toEqual(['1 bunch', '25 stems per bunch']);
  });

  it('sin bunch (rosas) o con datos que no cuadran no muestra nada', () => {
    expect(bunchesLabel({ ...box, stemsPerBunch: null })).toBeNull();
    expect(bunchesLabel({ ...box, stemsPerBunch: 30 })).toBeNull();
  });
});
