import { slugify } from '@shared/utils/slugify';

/** Categoría activa tal como la publica el backend. */
export interface PublishedCategory {
  id: string;
  name: string;
  /** Sección del menú a la que pertenece, o null si no está en el menú. */
  sectionId?: string | null;
}

/** Sección del menú "Products" (Roses, Flowers…) con sus categorías activas, en orden. */
export interface PublishedSection {
  id: string;
  name: string;
  categories: { id: string; name: string }[];
}

/** Lo que publica GET /categories/published. */
export interface PublishedMenu {
  categories: PublishedCategory[];
  sections: PublishedSection[];
}

/** Un enlace del menú "Products": a la página del catálogo filtrada por una categoría. */
export interface ProductsMenuLink {
  label: string;
  /** Slug de la categoría (va en `?category=`). */
  category: string;
}

/** Una columna del menú "Products": el título filtra por toda la sección (`?section=`). */
export interface ProductsMenuSection {
  label: string;
  /** Slug de la sección (va en `?section=`). */
  section: string;
  links: ProductsMenuLink[];
}

/** Ruta de la página "All Products" (Shop all). */
export const CATALOG_PATH = '/shop-all';

/** Las columnas del menú, en el orden del admin; sin secciones vacías ni enlaces repetidos. */
export function buildProductsMenu(menu: PublishedMenu): ProductsMenuSection[] {
  const seen = new Set<string>();
  return menu.sections
    .map((s) => ({
      label: s.name.trim(),
      section: slugify(s.name),
      links: s.categories
        .map((c) => ({ label: c.name.trim(), category: slugify(c.name) }))
        .filter((c) => c.label && c.category && !seen.has(c.category) && seen.add(c.category)),
    }))
    .filter((s) => s.label && s.section && s.links.length);
}

/** Nombre de la sección de cada categoría (por id), para filtrar el catálogo por sección. */
export function sectionNameByCategory(menu: PublishedMenu): Map<string, string> {
  const names = new Map<string, string>();
  for (const section of menu.sections) {
    for (const category of section.categories) names.set(category.id, section.name);
  }
  return names;
}
