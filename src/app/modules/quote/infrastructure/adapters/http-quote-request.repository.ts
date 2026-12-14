import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { QuoteRequestPayload, UnavailableProductsError } from '../../domain/models/quote-request';
import { QuoteRequestRepository } from '../../domain/ports/quote-request.repository';

/** Adaptador HTTP: POST {apiUrl}/quote-requests → { id, createdAt }; 422 = productos no disponibles. */
@Injectable()
export class HttpQuoteRequestRepository extends QuoteRequestRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override async send(payload: QuoteRequestPayload): Promise<{ id: string; reference: string | null }> {
    try {
      const res = await firstValueFrom(
        this.http.post<{ id: string; reference?: unknown }>(`${this.baseUrl}/quote-requests`, payload).pipe(timeout(15000)),
      );
      // Solo un número con el formato esperado se muestra al cliente.
      const reference = typeof res.reference === 'string' && /^TR-\d{5,}$/.test(res.reference) ? res.reference : null;
      return { id: res.id, reference };
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 422) {
        const ids = (error.error as { unavailableProductIds?: unknown })?.unavailableProductIds;
        throw new UnavailableProductsError(Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : []);
      }
      throw error;
    }
  }
}
