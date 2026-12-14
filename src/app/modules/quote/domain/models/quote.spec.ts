import { describe, expect, it } from 'vitest';
import { QUOTE_MAX_ITEMS, QuoteItem, addToQuote, isInQuote, parseQuoteItems, removeFromQuote } from './quote';

const item = (id: string): QuoteItem => ({ productId: id, slug: id, name: `P ${id}`, imageUrl: `${id}.png`, category: null });

describe('lista de cotización', () => {
  it('agrega al final sin repetir y quita', () => {
    let items = addToQuote([], item('a'));
    items = addToQuote(items, item('b'));
    items = addToQuote(items, item('a'));
    expect(items.map((i) => i.productId)).toEqual(['a', 'b']);
    expect(isInQuote(items, 'b')).toBe(true);
    expect(removeFromQuote(items, 'a').map((i) => i.productId)).toEqual(['b']);
  });

  it('no pasa del tope', () => {
    const full = Array.from({ length: QUOTE_MAX_ITEMS }, (_, i) => item(String(i)));
    expect(addToQuote(full, item('x'))).toHaveLength(QUOTE_MAX_ITEMS);
  });

  it('lee lo guardado descartando lo mal formado y los repetidos', () => {
    expect(parseQuoteItems('nope')).toEqual([]);
    expect(
      parseQuoteItems([item('a'), { ...item('b'), name: 3 }, null, item('a'), { ...item('c'), category: 'Bouquets' }]),
    ).toEqual([item('a'), { ...item('c'), category: 'Bouquets' }]);
  });
});
