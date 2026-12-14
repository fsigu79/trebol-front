import { QuoteItem } from '../models/quote';

/** Puerto: dónde se guarda la lista de cotización entre visitas. */
export abstract class QuoteStorage {
  abstract load(): QuoteItem[];
  abstract save(items: QuoteItem[]): void;
}
