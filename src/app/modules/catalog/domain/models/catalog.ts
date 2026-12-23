import { slugify } from '@shared/utils/slugify';
import { SEARCH_MAX_LENGTH, searchProducts, searchTerms } from './search';

/** Producto del catálogo público (backend GET /products/catalog). */
export interface CatalogProduct {
  id: string;
  /** Para la URL del detalle: /shop-all/<slug>. */
  slug: string;
  name: string;
  imageUrl: string;
  isBestSeller: boolean;
  category: { id: string; name: string } | null;
  colors: { id: string; name: string; hex: string }[];
  stemLengths: { id: string; label: string; detail: string | null }[];
}

export type CatalogSort = 'best-sellers' | 'name-asc' | 'name-desc';

export const CATALOG_SORTS: { value: CatalogSort; label: string }[] = [
  { value: 'best-sellers', label: 'Best sellers' },
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
];

export const CATALOG_PAGE_SIZE = 16;

/** Estado de la página, tal como va en la URL: categoría, colores y largos por su slug. */
export interface CatalogQuery {
  /** Texto del buscador (?q=), tal como se escribió. Vacío = sin búsqueda. */
  search: string;
  category: string | null;
  /** Sección del menú (?section=roses): todas sus categorías. Si hay categoría, manda la categoría. */
  section: string | null;
  colors: string[];
  lengths: string[];
  sort: CatalogSort;
  page: number;
}

export const EMPTY_QUERY: CatalogQuery = {
  search: '',
  category: null,
  section: null,
  colors: [],
  lengths: [],
  sort: 'best-sellers',
  page: 1,
};

export interface FacetOption {
  slug: string;
  label: string;
  /** Productos que quedarían al elegirla, con los demás filtros aplicados. */
  count: number;
  selected: boolean;
}

export interface ColorFacet extends FacetOption {
  hex: string;
}

export interface CategoryLink {
  slug: string;
  label: string;
  selected: boolean;
}

export interface CatalogPage {
  products: CatalogProduct[];
  /** Total que cumple los filtros (todas las páginas). */
  total: number;
  /** Página válida (si la URL pedía una que no existe, la última). */
  page: number;
  pageCount: number;
  /** Rango mostrado, 1-based: "Showing from - to of total". */
  from: number;
  to: number;
  categories: CategoryLink[];
  colors: ColorFacet[];
  lengths: FacetOption[];
  /** Nombre de la categoría o sección elegida, o null si es "All Products". */
  categoryName: string | null;
  hasFilters: boolean;
  /** Lo que se buscó, si hay búsqueda. */
  search: string | null;
}

const list = (value: string | null): string[] =>
  (value ?? '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

/** Lee la URL sin confiar en ella: valores desconocidos se ignoran. */
export function parseCatalogQuery(params: Record<string, string | null>): CatalogQuery {
  const sort = CATALOG_SORTS.some((s) => s.value === params['sort']) ? (params['sort'] as CatalogSort) : 'best-sellers';
  const page = Number.parseInt(params['page'] ?? '', 10);
  return {
    search: (params['q'] ?? '').replace(/\s+/g, ' ').trim().slice(0, SEARCH_MAX_LENGTH),
    category: params['category']?.trim() || null,
    section: params['section']?.trim() || null,
    colors: [...new Set(list(params['color']))],
    lengths: [...new Set(list(params['length']))],
    sort,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Lo contrario: solo lo que no es el valor por defecto, para URLs cortas. */
export function toQueryParams(q: CatalogQuery): Record<string, string | null> {
  return {
    q: q.search || null,
    category: q.category,
    section: q.category ? null : q.section,
    color: q.colors.length ? q.colors.join(',') : null,
    length: q.lengths.length ? q.lengths.join(',') : null,
    sort: q.sort === 'best-sellers' ? null : q.sort,
    page: q.page > 1 ? String(q.page) : null,
  };
}

/** Categoría elegida o, si no hay, la sección (por el nombre de la sección de la categoría del producto). */
const categoryMatcher = (categories: CatalogCategoryRef[], q: CatalogQuery) => {
  if (q.category) return (p: CatalogProduct) => !!p.category && slugify(p.category.name) === q.category;
  if (!q.section) return () => true;
  const inSection = new Set(
    categories.filter((c) => c.section && slugify(c.section) === q.section).map((c) => slugify(c.name)),
  );
  return (p: CatalogProduct) => !!p.category && inSection.has(slugify(p.category.name));
};
const matchesColors = (p: CatalogProduct, q: CatalogQuery) =>
  !q.colors.length || p.colors.some((c) => q.colors.includes(slugify(c.name)));
const matchesLengths = (p: CatalogProduct, q: CatalogQuery) =>
  !q.lengths.length || p.stemLengths.some((l) => q.lengths.includes(slugify(l.label)));

/** Categoría activa con el nombre de su sección del menú (si tiene). */
export interface CatalogCategoryRef {
  name: string;
  section?: string | null;
}

const byName = (a: CatalogProduct, b: CatalogProduct) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });

function sortProducts(products: CatalogProduct[], sort: CatalogSort): CatalogProduct[] {
  const copy = [...products];
  if (sort === 'name-asc') return copy.sort(byName);
  if (sort === 'name-desc') return copy.sort((a, b) => byName(b, a));
  // Best sellers primero; dentro de cada grupo, el orden del admin (estable).
  return copy.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
}

/**
 * Filtra, ordena y pagina. Los conteos de cada filtro se calculan con los OTROS filtros aplicados
 * (p. ej. el conteo de "Red" respeta la categoría y los largos elegidos, no los otros colores).
 */
export function buildCatalogPage(
  products: CatalogProduct[],
  categories: CatalogCategoryRef[],
  q: CatalogQuery,
  pageSize = CATALOG_PAGE_SIZE,
): CatalogPage {
  const matchesCategory = categoryMatcher(categories, q);
  // Con búsqueda, se parte de los que coinciden (ordenados por parecido); los conteos de filtros también la respetan.
  const terms = searchTerms(q.search);
  if (terms.length) products = searchProducts(products, q.search);
  const filtered = products.filter((p) => matchesCategory(p) && matchesColors(p, q) && matchesLengths(p, q));
  const sorted = terms.length && q.sort === 'best-sellers' ? filtered : sortProducts(filtered, q.sort);
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(q.page, pageCount);
  const start = (page - 1) * pageSize;
  const pageItems = sorted.slice(start, start + pageSize);

  const colors = new Map<string, ColorFacet>();
  for (const p of products.filter((p) => matchesCategory(p) && matchesLengths(p, q))) {
    for (const c of p.colors) {
      const slug = slugify(c.name);
      const facet = colors.get(slug) ?? { slug, label: c.name, hex: c.hex, count: 0, selected: q.colors.includes(slug) };
      facet.count++;
      colors.set(slug, facet);
    }
  }
  // Un filtro elegido que ya no tiene productos (p. ej. al cambiar de categoría) se sigue mostrando, con 0, para poder quitarlo.
  for (const slug of q.colors) {
    if (colors.has(slug)) continue;
    const c = products.flatMap((p) => p.colors).find((c) => slugify(c.name) === slug);
    if (c) colors.set(slug, { slug, label: c.name, hex: c.hex, count: 0, selected: true });
  }
  const lengths = new Map<string, FacetOption>();
  for (const p of products.filter((p) => matchesCategory(p) && matchesColors(p, q))) {
    for (const l of p.stemLengths) {
      const slug = slugify(l.label);
      const facet = lengths.get(slug) ?? { slug, label: l.label, count: 0, selected: q.lengths.includes(slug) };
      facet.count++;
      lengths.set(slug, facet);
    }
  }

  for (const slug of q.lengths) {
    if (lengths.has(slug)) continue;
    const l = products.flatMap((p) => p.stemLengths).find((l) => slugify(l.label) === slug);
    if (l) lengths.set(slug, { slug, label: l.label, count: 0, selected: true });
  }

  const categoryLinks = categories.map((c) => ({ slug: slugify(c.name), label: c.name, selected: slugify(c.name) === q.category }));

  return {
    products: pageItems,
    total: sorted.length,
    page,
    pageCount,
    from: sorted.length ? start + 1 : 0,
    to: start + pageItems.length,
    categories: categoryLinks,
    colors: [...colors.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    lengths: [...lengths.values()].sort((a, b) =>
      a.label.localeCompare(b.label, undefined, { numeric: true, sensitivity: 'base' }),
    ),
    categoryName: categoryLinks.find((c) => c.selected)?.label ?? (q.category ? null : sectionName(categories, q.section)),
    hasFilters: !!q.category || !!q.section || q.colors.length > 0 || q.lengths.length > 0,
    search: terms.length ? q.search : null,
  };
}

/** Nombre de la sección por su slug, o null si no hay sección o no existe. */
function sectionName(categories: CatalogCategoryRef[], slug: string | null): string | null {
  if (!slug) return null;
  return categories.find((c) => c.section && slugify(c.section) === slug)?.section ?? null;
}

/** Páginas a mostrar: 1 2 3 … 67 68. `null` = puntos suspensivos. */
export function pageWindow(page: number, pageCount: number): (number | null)[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const keep = new Set([1, 2, pageCount - 1, pageCount, page - 1, page, page + 1]);
  if (page <= 3) [3].forEach((n) => keep.add(n));
  const pages = [...keep].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  pages.forEach((n, i) => {
    if (i && n - pages[i - 1] > 1) out.push(null);
    out.push(n);
  });
  return out;
}
