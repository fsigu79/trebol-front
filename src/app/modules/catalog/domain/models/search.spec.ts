import { describe, expect, it } from 'vitest';
import type { CatalogProduct } from './catalog';
import { matchesSearch, normalizeSearch, relatedSearches, searchProducts, searchTerms } from './search';

const product = (name: string, category: string | null, colors: string[], isBestSeller = false): CatalogProduct => ({
  id: name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  imageUrl: '',
  isBestSeller,
  category: category ? { id: category, name: category } : null,
  colors: colors.map((c) => ({ id: c, name: c, hex: '#000000' })),
  stemLengths: [],
});

const PRODUCTS = [
  product('Freedom Rose', 'Fresh-Cut Roses', ['Red']),
  product('Raimbow Rose', 'Tinted Roses', ['Red', 'Blue', 'Yellow']),
  product('Carnations', 'Flowers & Greenery', ['White', 'Pink']),
  product('Eucalyptus Baby Blue', 'Flowers & Greenery', ['Green']),
  product('Red Bouquet', 'Bouquets', ['Red'], true),
];

describe('normalizeSearch', () => {
  it('quita tildes, signos y espacios de más', () => {
    expect(normalizeSearch('  Rosás   ROJAS!! ')).toBe('rosas rojas');
    expect(normalizeSearch('Flowers & Greenery')).toBe('flowers and greenery');
  });
  it('corta a 80 caracteres', () => {
    expect(normalizeSearch('a'.repeat(200))).toHaveLength(80);
  });
});

describe('searchTerms', () => {
  it('pasa a singular y no repite', () => {
    expect(searchTerms('Roses rose bouquets')).toEqual(['rose', 'bouquet']);
    expect(searchTerms('   ')).toEqual([]);
  });
});

describe('matchesSearch / searchProducts', () => {
  it('busca en nombre, categoría y colores; cada palabra tiene que estar', () => {
    expect(matchesSearch(PRODUCTS[0], searchTerms('red roses'))).toBe(true);
    expect(matchesSearch(PRODUCTS[2], searchTerms('red roses'))).toBe(false);
    expect(matchesSearch(PRODUCTS[3], searchTerms('greenery'))).toBe(true);
  });

  it('acepta el comienzo de una palabra', () => {
    expect(searchProducts(PRODUCTS, 'fre').map((p) => p.name)).toEqual(['Freedom Rose']);
  });

  it('pone primero lo que coincide en el nombre', () => {
    expect(searchProducts(PRODUCTS, 'red').map((p) => p.name)).toEqual(['Red Bouquet', 'Freedom Rose', 'Raimbow Rose']);
  });

  it('sin texto no devuelve nada', () => {
    expect(searchProducts(PRODUCTS, '  ')).toEqual([]);
  });
});

describe('relatedSearches', () => {
  it('sin texto: las populares que tienen resultados', () => {
    expect(relatedSearches(PRODUCTS, '')).toEqual(['Roses', 'Red Roses', 'Bouquets']);
  });

  it('con texto: sugerencias que empiezan igual y dan resultados, sin repetir la búsqueda', () => {
    const related = relatedSearches(PRODUCTS, 'red');
    expect(related[0]).toBe('Red Roses');
    expect(related).toContain('Red Bouquet');
    expect(related.map((r) => r.toLowerCase())).not.toContain('red');
    expect(relatedSearches(PRODUCTS, 'zzz')).toEqual(['Roses', 'Red Roses', 'Bouquets']);
  });
});
