import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedFaqPage } from '../../domain/models/faq-page';
import { ManagedFaqPageRepository } from '../../domain/ports/managed-faq-page.repository';

/** Si el backend tarda más, la página no espera: muestra el contenido por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/faq (público). */
@Injectable()
export class HttpManagedFaqPageRepository extends ManagedFaqPageRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedFaqPage> {
    return firstValueFrom(this.http.get<ManagedFaqPage>(`${this.baseUrl}/site/faq`).pipe(timeout(TIMEOUT_MS)));
  }
}
