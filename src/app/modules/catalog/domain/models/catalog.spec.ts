import { describe, expect, it } from 'vitest';
import { CatalogProduct, EMPTY_QUERY, buildCatalogPage, pageWindow, parseCatalogQuery, toQueryParams } from './catalog';

const red = { id: 'c1', name: 'Red', hex: '#A50E0E' };
const white = { id: 'c2', name: 'White', hex: '#FFFFFF' };
const pink = { id: 'c3', name: 'Pink', hex: '#F4A6C6' };
const cm = (label: string) => ({ id: label, label, detail: null });

const product = (name: string, extra: Partial<CatalogProduct> = {}): CatalogProduct => ({
  id: name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  imageUrl: `${name}.png`,
  isBestSeller: false,
  category: { id: 'k1', name: 'Fresh-Cut Roses' },
  colors: [red],
  stemLengths: [cm('50 CM')],
  ...extra,
});

const products = [
  product('Cupid Love', { colors: [red, white, pink], stemLengths: [cm('50 CM'), cm('60 CM')] }),
  product('Bouquet Joy', { category: { id: 'k2', name: 'Bouquets' }, colors: [pink], isBestSeller: true }),
  product('Alba', { colors: [white], stemLengths: [cm('100 CM'), cm('60 CM')] }),
];
const categories = [{ name: 'Fresh-Cut Roses' }, { name: 'Bouquets' }];

describe('parseCatalogQuery / toQueryParams', () => {
  it('lee la URL e ignora valores invÃ¡lidos', () => {
    expect(parseCatalogQuery({ category: 'bouquets', color: 'red, pink,red', length: '', sort: 'x', page: '-2' })).toEqual({
      search: '',
      category: 'bouquets',
      section: null,
      colors: ['red', 'pink'],
      lengths: [],
      sort: 'best-sellers',
      page: 1,
    });
    expect(parseCatalogQuery({ sort: 'name-desc', page: '3' })).toMatchObject({ sort: 'name-desc', page: 3 });
  });

  it('omite los valores por defecto y es reversible', () => {
    expect(toQueryParams(EMPTY_QUERY)).toEqual({ q: null, category: null, section: null, color: null, length: null, sort: null, page: null });
    const q = { search: 'red roses', category: 'bouquets', section: null, colors: ['red', 'pink'], lengths: ['50-cm'], sort: 'name-asc' as const, page: 2 };
    expect(parseCatalogQuery(toQueryParams(q))).toEqual(q);
  });
});

describe('buildCatalogPage', () => {
  it('sin filtros: best sellers primero, luego el orden del admin', () => {
    const page = buildCatalogPage(products, categories, EMPTY_QUERY);
    expect(page.products.map((p) => p.name)).toEqual(['Bouquet Joy', 'Cupid Love', 'Alba']);
    expect(page).toMatchObject({ total: 3, from: 1, to: 3, page: 1, pageCount: 1, categoryName: null, hasFilters: false });
  });

  it('ordena por nombre', () => {
    const asc = buildCatalogPage(products, categories, { ...EMPTY_QUERY, sort: 'name-asc' });
    expect(asc.products.map((p) => p.name)).toEqual(['Alba', 'Bouquet Joy', 'Cupid Love']);
    const desc = buildCatalogPage(products, categories, { ...EMPTY_QUERY, sort: 'name-desc' });
    expect(desc.products.map((p) => p.name)).toEqual(['Cupid Love', 'Bouquet Joy', 'Alba']);
  });

  it('filtra por categorÃ­a, color y largo, y cuenta cada filtro con los demÃ¡s aplicados', () => {
    const page = buildCatalogPage(products, categories, { ...EMPTY_QUERY, category: 'fresh-cut-roses', colors: ['white'] });
    expect(page.products.map((p) => p.name)).toEqual(['Cupid Love', 'Alba']);
    expect(page.categoryName).toBe('Fresh-Cut Roses');
    expect(page.categories.find((c) => c.selected)?.slug).toBe('fresh-cut-roses');
    // Colores: dentro de la categorÃ­a, sin el filtro de color
    // (mÃ¡s productos primero; empate por nombre)
    expect(page.colors.map((c) => [c.slug, c.count, c.selected])).toEqual([
      ['white', 2, true],
      ['pink', 1, false],
      ['red', 1, false],
    ]);
    // Largos: categorÃ­a + color white, orden natural (50 < 60 < 100)
    expect(page.lengths.map((l) => [l.label, l.count])).toEqual([
      ['50 CM', 1],
      ['60 CM', 2],
      ['100 CM', 1],
    ]);
  });

  it('un filtro elegido sin productos sigue visible con 0, para poder quitarlo', () => {
    const page = buildCatalogPage(products, categories, { ...EMPTY_QUERY, category: 'bouquets', colors: ['white'] });
    expect(page.total).toBe(0);
    expect(page.from).toBe(0);
    expect(page.colors.find((c) => c.slug === 'white')).toMatchObject({ count: 0, selected: true, hex: '#FFFFFF' });
  });

  it('pagina y corrige una pÃ¡gina fuera de rango', () => {
    const many = Array.from({ length: 35 }, (_, i) => product(`P${i + 1}`));
    const second = buildCatalogPage(many, categories, { ...EMPTY_QUERY, page: 2 });
    expect(second).toMatchObject({ page: 2, pageCount: 3, from: 17, to: 32, total: 35 });
    const tooFar = buildCatalogPage(many, categories, { ...EMPTY_QUERY, page: 9 });
    expect(tooFar).toMatchObject({ page: 3, from: 33, to: 35 });
  });
});

describe('buildCatalogPage por secciÃ³n del menÃº (?section=)', () => {
  const withSections = [
    { name: 'Fresh-Cut Roses', section: 'Roses' },
    { name: 'Garden Roses', section: 'Roses' },
    { name: 'Bouquets', section: 'Bouquets' },
    { name: 'Others', section: null },
  ];
  const garden = product('Garden Joy', { category: { id: 'k3', name: 'Garden Roses' } });

  it('muestra los productos de todas las categorÃ­as de la secciÃ³n, con su nombre de tÃ­tulo', () => {
    const page = buildCatalogPage([...products, garden], withSections, { ...EMPTY_QUERY, section: 'roses' });
    expect(page.products.map((p) => p.name).sort()).toEqual(['Alba', 'Cupid Love', 'Garden Joy']);
    expect(page.categoryName).toBe('Roses');
    expect(page.hasFilters).toBe(true);
  });

  it('si hay categorÃ­a, manda la categorÃ­a; una secciÃ³n que no existe no deja productos', () => {
    const page = buildCatalogPage([...products, garden], withSections, { ...EMPTY_QUERY, section: 'roses', category: 'garden-roses' });
    expect(page.products.map((p) => p.name)).toEqual(['Garden Joy']);
    expect(page.categoryName).toBe('Garden Roses');
    expect(buildCatalogPage(products, withSections, { ...EMPTY_QUERY, section: 'nope' }).total).toBe(0);
  });

  it('lee ?section= y no la repite en la URL si hay categorÃ­a', () => {
    expect(parseCatalogQuery({ section: ' roses ' }).section).toBe('roses');
    expect(toQueryParams({ ...EMPTY_QUERY, section: 'roses', category: 'bouquets' })['section']).toBeNull();
  });
});

describe('pageWindow', () => {
  it('muestra todas si son pocas', () => {
    expect(pageWindow(1, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('abrevia con puntos suspensivos', () => {
    expect(pageWindow(1, 68)).toEqual([1, 2, 3, null, 67, 68]);
    expect(pageWindow(30, 68)).toEqual([1, 2, null, 29, 30, 31, null, 67, 68]);
    expect(pageWindow(68, 68)).toEqual([1, 2, null, 67, 68]);
  });
});

describe('buildCatalogPage con bÃºsqueda (?q=)', () => {
  it('filtra por el texto, y los conteos de filtros la respetan', () => {
    const all = buildCatalogPage(products, categories, EMPTY_QUERY);
    const page = buildCatalogPage(products, categories, { ...EMPTY_QUERY, search: products[0].name });
    expect(page.search).toBe(products[0].name);
    expect(page.total).toBeGreaterThan(0);
    expect(page.total).toBeLessThanOrEqual(all.total);
    expect(page.products[0].name).toBe(products[0].name);
    const colorTotal = page.colors.reduce((n, c) => n + c.count, 0);
    expect(colorTotal).toBeLessThanOrEqual(all.colors.reduce((n, c) => n + c.count, 0));
  });

  it('sin coincidencias, vacÃ­o; con espacios solamente, sin bÃºsqueda', () => {
    expect(buildCatalogPage(products, categories, { ...EMPTY_QUERY, search: 'zzzz' }).total).toBe(0);
    expect(buildCatalogPage(products, categories, { ...EMPTY_QUERY, search: '   ' }).search).toBeNull();
  });

  it('lee ?q= recortando espacios', () => {
    expect(parseCatalogQuery({ q: '  red   roses ' }).search).toBe('red roses');
  });
});
