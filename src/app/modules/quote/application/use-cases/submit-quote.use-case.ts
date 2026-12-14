import { QuoteErrors, QuoteRequestInput, validateQuoteRequest } from '../../domain/models/quote-request';
import { QuoteRequestRepository } from '../../domain/ports/quote-request.repository';

export type SubmitQuoteResult = { ok: true; id: string; reference: string | null } | { ok: false; errors: QuoteErrors };

/** Valida y envía la solicitud. Los errores de red/servidor se propagan (la página muestra "reintentar"). */
export class SubmitQuoteUseCase {
  constructor(private readonly repository: QuoteRequestRepository) {}

  async execute(input: QuoteRequestInput): Promise<SubmitQuoteResult> {
    const { payload, errors } = validateQuoteRequest(input);
    if (!payload) return { ok: false, errors };
    const { id, reference } = await this.repository.send(payload);
    return { ok: true, id, reference };
  }
}
