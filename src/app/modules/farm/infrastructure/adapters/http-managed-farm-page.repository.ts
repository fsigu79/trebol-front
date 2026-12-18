import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedFarmPage } from '../../domain/models/farm-page';
import { ManagedFarmPageRepository } from '../../domain/ports/managed-farm-page.repository';

/** Si el backend tarda más, la página no espera: muestra el contenido por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/farm (público). */
@Injectable()
export class HttpManagedFarmPageRepository extends ManagedFarmPageRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedFarmPage> {
    return firstValueFrom(this.http.get<ManagedFarmPage>(`${this.baseUrl}/site/farm`).pipe(timeout(TIMEOUT_MS)));
  }
}
