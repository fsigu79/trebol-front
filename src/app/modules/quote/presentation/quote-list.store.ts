import { Injectable, computed, inject, signal } from '@angular/core';
import { QuoteItem, addToQuote, isInQuote, removeFromQuote } from '../domain/models/quote';
import { QuoteStorage } from '../domain/ports/quote.storage';

/** Estado de la lista de cotización para la UI (header, tarjetas, detalle). Se guarda en cada cambio. */
@Injectable({ providedIn: 'root' })
export class QuoteListStore {
  private readonly storage = inject(QuoteStorage);
  private readonly state = signal<QuoteItem[]>(this.storage.load());

  readonly items = this.state.asReadonly();
  readonly count = computed(() => this.state().length);

  /** También se actualiza si se cambia en otra pestaña. */
  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', () => this.state.set(this.storage.load()));
    }
  }

  has(productId: string): boolean {
    return isInQuote(this.state(), productId);
  }

  remove(productId: string): void {
    this.update(removeFromQuote(this.state(), productId));
  }

  clear(): void {
    this.update([]);
  }

  /** Agrega o quita; devuelve si quedó en la lista. */
  toggle(item: QuoteItem): boolean {
    const inList = this.has(item.productId);
    this.update(inList ? removeFromQuote(this.state(), item.productId) : addToQuote(this.state(), item));
    return !inList;
  }

  private update(items: QuoteItem[]): void {
    this.state.set(items);
    this.storage.save(items);
  }
}
