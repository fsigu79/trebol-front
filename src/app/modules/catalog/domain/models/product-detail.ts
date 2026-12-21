import { slugify } from '@shared/utils/slugify';

/** Primer segmento de la URL de un producto sin categoría (y página "All Products"). */
export const NO_CATEGORY_SEGMENT = 'shop-all';

/**
 * URL de un producto: /<slug de su categoría>/<slug del producto>, p. ej. /tinted-roses/lavander-mix-box-rose.
 * Sin categoría: /shop-all/<slug>.
 */
export function productPath(product: { slug: string; category: { name: string } | null }): string {
  return `/${product.category ? slugify(product.category.name) : NO_CATEGORY_SEGMENT}/${product.slug}`;
}

/** Detalle público de un producto (backend GET /products/catalog/:slug). */
export interface ProductDetail {
  id: string;
  slug: string;
  name: string;
  subtitle: string | null;
  /** Texto plano; los párrafos van separados por una línea en blanco. */
  description: string | null;
  /** Long description, shown below the details. Plain text; paragraphs separated by a blank line. */
  longDescription: string | null;
  /** Tabla "Detail / Value", en el orden del admin. */
  specs: { label: string; value: string }[];
  /** Galería en orden: la primera es la principal. */
  images: { id: string; url: string }[];
  category: { id: string; name: string } | null;
  colors: { id: string; name: string; hex: string }[];
  stemLengths: { id: string; label: string; detail: string | null }[];
  boxes: ProductDetailBox[];
}

/** Caja del producto; stemsPerBunch solo en flores que se venden por bunch (null en las demás). */
export interface ProductDetailBox {
  boxTypeId: string;
  name: string;
  detail: string | null;
  stemsPerBox: number;
  stemsPerBunch: number | null;
}

/**
 * Flores por bunch: ["14 bunches", "25 stems per bunch"] (dos líneas cortas para la columna de la caja);
 * null si la caja no se vende por bunch.
 */
export function bunchesLabel(box: ProductDetailBox): [string, string] | null {
  const perBunch = box.stemsPerBunch;
  if (!perBunch || box.stemsPerBox % perBunch !== 0) return null;
  const bunches = box.stemsPerBox / perBunch;
  return [`${bunches} ${bunches === 1 ? 'bunch' : 'bunches'}`, `${perBunch} ${perBunch === 1 ? 'stem' : 'stems'} per bunch`];
}

/** Párrafos de la descripción (sin vacíos). */
export function descriptionParagraphs(description: string | null): string[] {
  return (description ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}
