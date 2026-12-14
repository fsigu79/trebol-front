import { QuoteRequestPayload } from '../models/quote-request';

/** Puerto: envío de la solicitud de cotización (backend POST /quote-requests). */
export abstract class QuoteRequestRepository {
  /**
   * Devuelve el id y el número legible ("TR-00001"; null si el backend no lo manda).
   * Lanza UnavailableProductsError si algún producto ya no está publicado.
   */
  abstract send(payload: QuoteRequestPayload): Promise<{ id: string; reference: string | null }>;
}
