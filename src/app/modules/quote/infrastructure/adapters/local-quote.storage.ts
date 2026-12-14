import { Injectable } from '@angular/core';
import { QuoteItem, parseQuoteItems } from '../../domain/models/quote';
import { QuoteStorage } from '../../domain/ports/quote.storage';

const KEY = 'trebol.quote';

/** Adaptador: localStorage del navegador. Sin acceso (modo privado, SSR), la lista vive solo en memoria. */
@Injectable()
export class LocalQuoteStorage extends QuoteStorage {
  override load(): QuoteItem[] {
    try {
      return parseQuoteItems(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
    } catch {
      return [];
    }
  }

  override save(items: QuoteItem[]): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* sin espacio o sin acceso: se sigue en memoria */
    }
  }
}
