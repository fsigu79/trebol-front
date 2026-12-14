import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { LegalDocumentKind, LegalDocumentSource } from '../../domain/models/legal-document';
import { LegalDocumentRepository } from '../../domain/ports/legal-document.repository';

/** Si el backend tarda más, la página no espera: muestra los textos por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/legal/{kind} (público). */
@Injectable()
export class HttpLegalDocumentRepository extends LegalDocumentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(kind: LegalDocumentKind): Promise<LegalDocumentSource> {
    return firstValueFrom(
      this.http.get<LegalDocumentSource>(`${this.baseUrl}/site/legal/${kind}`).pipe(timeout(TIMEOUT_MS)),
    );
  }
}
