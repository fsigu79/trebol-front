import type { CatalogProduct } from './catalog';

/** Lo más largo que se acepta en el buscador (y en ?q=). */
export const SEARCH_MAX_LENGTH = 80;

/** Búsquedas sugeridas cuando el buscador está vacío (solo se muestran las que tienen resultados). */
export const POPULAR_SEARCHES: readonly string[] = ['Roses', 'St Valentine', 'Red Roses', 'Bouquets', 'Preserved Roses'];

/** "Rosas  ROJAS!" → "rosas rojas": minúsculas, sin tildes ni signos, espacios simples. */
export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .slice(0, SEARCH_MAX_LENGTH)
    .trim();
}

/** Singular aproximado, para que "roses" encuentre "Rose" y "bouquet" encuentre "Bouquets". */
function stem(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.length > 3 && word.endsWith('es') && /(xes|ches|shes)$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

const words = (text: string) => normalizeSearch(text).split(' ').filter(Boolean).map(stem);

/** Las palabras buscadas (sin repetir). Vacío = no hay búsqueda. */
export function searchTerms(query: string): string[] {
  return [...new Set(words(query))];
}

/** Dónde se busca: nombre, categoría y colores. */
function haystack(p: CatalogProduct): string[] {
  return words([p.name, p.category?.name ?? '', ...p.colors.map((c) => c.name)].join(' '));
}

/** Cada palabra buscada tiene que ser el comienzo de alguna palabra del producto ("fre" → "Freedom"). */
export function matchesSearch(product: CatalogProduct, terms: string[]): boolean {
  if (!terms.length) return true;
  const hay = haystack(product);
  return terms.every((t) => hay.some((w) => w.startsWith(t)));
}

/** Qué tan bien coincide: el nombre pesa más que la categoría o el color. */
function score(p: CatalogProduct, terms: string[], normalized: string): number {
  const name = normalizeSearch(p.name);
  const nameWords = words(p.name);
  let s = 0;
  if (name === normalized) s += 100;
  else if (name.startsWith(normalized)) s += 50;
  s += terms.filter((t) => nameWords.some((w) => w.startsWith(t))).length * 10;
  if (p.isBestSeller) s += 1;
  return s;
}

/** Productos que coinciden, los más parecidos primero (a igual puntaje, el orden del admin). */
export function searchProducts(products: CatalogProduct[], query: string): CatalogProduct[] {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const normalized = normalizeSearch(query);
  return products
    .map((p, i) => ({ p, i, s: matchesSearch(p, terms) ? score(p, terms, normalized) : -1 }))
    .filter((r) => r.s >= 0)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((r) => r.p);
}

/**
 * Búsquedas relacionadas: sin texto, las populares; con texto, categorías, colores y nombres que empiezan
 * igual. Solo las que darían resultados, sin la que ya se buscó; si no hay ninguna, las populares.
 */
export function relatedSearches(products: CatalogProduct[], query: string, max = 5): string[] {
  const normalized = normalizeSearch(query);
  const hasResults = (s: string) => searchProducts(products, s).length > 0;
  if (!normalized) return POPULAR_SEARCHES.filter(hasResults).slice(0, max);

  const candidates = new Map<string, string>();
  const add = (label: string) => {
    const key = normalizeSearch(label);
    if (key && key !== normalized && !candidates.has(key)) candidates.set(key, label);
  };
  POPULAR_SEARCHES.forEach(add);
  products.forEach((p) => p.category && add(p.category.name));
  products.forEach((p) => p.colors.forEach((c) => add(`${c.name} Roses`)));
  products.forEach((p) => add(p.name));

  const terms = searchTerms(query);
  const last = terms[terms.length - 1];
  const ranked = [...candidates.entries()]
    .map(([key, label]) => {
      const ws = words(key);
      const all = terms.every((t) => ws.some((w) => w.startsWith(t)));
      const lastOnly = ws.some((w) => w.startsWith(last));
      return { label, rank: key.startsWith(normalized) ? 0 : all ? 1 : lastOnly ? 2 : 3 };
    })
    .filter((c) => c.rank < 3)
    .sort((a, b) => a.rank - b.rank || a.label.length - b.label.length);

  const out: string[] = [];
  for (const c of ranked) {
    if (out.length >= max) break;
    if (hasResults(c.label)) out.push(c.label);
  }
  // Nada parecido (p. ej. un error de tipeo): las populares, para no dejar al cliente sin salida.
  return out.length ? out : relatedSearches(products, '', max);
}
