/** Un producto en la lista de cotización (lo necesario para mostrarlo sin volver a pedirlo). */
export interface QuoteItem {
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  /** Nombre de su categoría, o null (para armar su URL). */
  category: string | null;
}

/** Tope de productos distintos en una cotización. */
export const QUOTE_MAX_ITEMS = 100;

export const isInQuote = (items: readonly QuoteItem[], productId: string): boolean =>
  items.some((i) => i.productId === productId);

/** Agrega al final; si ya está o se llegó al tope, la lista no cambia. */
export function addToQuote(items: readonly QuoteItem[], item: QuoteItem): QuoteItem[] {
  if (isInQuote(items, item.productId) || items.length >= QUOTE_MAX_ITEMS) return [...items];
  return [...items, item];
}

export const removeFromQuote = (items: readonly QuoteItem[], productId: string): QuoteItem[] =>
  items.filter((i) => i.productId !== productId);

/** Lo guardado puede venir viejo o manipulado: solo se aceptan ítems bien formados, sin repetidos. */
export function parseQuoteItems(raw: unknown): QuoteItem[] {
  if (!Array.isArray(raw)) return [];
  const str = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length <= 2000;
  let items: QuoteItem[] = [];
  for (const r of raw) {
    if (!r || typeof r !== 'object') continue;
    const { productId, slug, name, imageUrl, category } = r as Record<string, unknown>;
    if (!str(productId) || !str(slug) || !str(name) || !str(imageUrl)) continue;
    if (category !== null && !str(category)) continue;
    items = addToQuote(items, { productId, slug, name, imageUrl, category });
  }
  return items;
}
