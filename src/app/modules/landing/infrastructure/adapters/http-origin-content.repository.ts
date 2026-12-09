import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedOrigin, OriginContentRepository } from '../../domain/ports/origin-content.repository';

/** Si el backend tarda más, la página no espera: muestra la sección por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/home/origin (público). */
@Injectable()
export class HttpOriginContentRepository extends OriginContentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedOrigin> {
    return firstValueFrom(this.http.get<ManagedOrigin>(`${this.baseUrl}/site/home/origin`).pipe(timeout(TIMEOUT_MS)));
  }
}
