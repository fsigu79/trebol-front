import { describe, expect, it, vi } from 'vitest';
import { QuoteRequestInput } from '../../domain/models/quote-request';
import { QuoteRequestRepository } from '../../domain/ports/quote-request.repository';
import { SubmitQuoteUseCase } from './submit-quote.use-case';

const input: QuoteRequestInput = {
  firstName: 'Jane',
  lastName: 'Doe',
  company: 'Bloom & Co',
  email: 'jane@example.com',
  country: 'US',
  phone: '+13055550123',
  importsFromEcuador: false,
  message: 'Hi',
  productIds: ['p1'],
};

const repo = () =>
  new (class extends QuoteRequestRepository {
    override send = vi.fn(async () => ({ id: 'q1', reference: 'TR-00007' }));
  })();

describe('SubmitQuoteUseCase', () => {
  it('envía lo válido', async () => {
    const r = repo();
    expect(await new SubmitQuoteUseCase(r).execute(input)).toEqual({ ok: true, id: 'q1', reference: 'TR-00007' });
    expect(r.send).toHaveBeenCalledWith(expect.objectContaining({ company: 'Bloom & Co', productIds: ['p1'] }));
  });

  it('con errores no llama al backend', async () => {
    const r = repo();
    const result = await new SubmitQuoteUseCase(r).execute({ ...input, email: '' });
    expect(result).toEqual({ ok: false, errors: { email: 'Please enter your email address.' } });
    expect(r.send).not.toHaveBeenCalled();
  });
});
