import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedQualityPage } from '../../domain/models/quality-page';
import { ManagedQualityPageRepository } from '../../domain/ports/managed-quality-page.repository';

/** Si el backend tarda más, la página no espera: muestra el contenido por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/quality (público). */
@Injectable()
export class HttpManagedQualityPageRepository extends ManagedQualityPageRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedQualityPage> {
    return firstValueFrom(this.http.get<ManagedQualityPage>(`${this.baseUrl}/site/quality`).pipe(timeout(TIMEOUT_MS)));
  }
}
