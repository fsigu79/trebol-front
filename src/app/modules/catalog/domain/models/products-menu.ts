import { slugify } from '@shared/utils/slugify';

/** Categoría activa tal como la publica el backend. */
export interface PublishedCategory {
  id: string;
  name: string;
}

/** Un enlace del submenú "Products" del header: a la página del catálogo, filtrada o no. */
export interface ProductsMenuLink {
  label: string;
  /** Slug de la categoría (va en `?category=`), o null para "All Products". */
  category: string | null;
}

/** Ruta de la página "All Products". */
export const CATALOG_PATH = '/shop-all';

export const ALL_PRODUCTS_LINK: ProductsMenuLink = { label: 'All Products', category: null };

/** "All Products" primero y después cada categoría, filtrando por su slug. */
export function buildProductsMenu(categories: PublishedCategory[]): ProductsMenuLink[] {
  const seen = new Set<string>();
  const links = categories
    .map((c) => ({ label: c.name.trim(), slug: slugify(c.name) }))
    .filter((c) => c.label && c.slug && !seen.has(c.slug) && seen.add(c.slug))
    .map((c) => ({ label: c.label, category: c.slug }));
  return [ALL_PRODUCTS_LINK, ...links];
}
