import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedHowToBuyPage } from '../../domain/models/how-to-buy-page';
import { ManagedHowToBuyPageRepository } from '../../domain/ports/managed-how-to-buy-page.repository';

/** Si el backend tarda más, la página no espera: muestra el contenido por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/how-to-buy (público). */
@Injectable()
export class HttpManagedHowToBuyPageRepository extends ManagedHowToBuyPageRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedHowToBuyPage> {
    return firstValueFrom(this.http.get<ManagedHowToBuyPage>(`${this.baseUrl}/site/how-to-buy`).pipe(timeout(TIMEOUT_MS)));
  }
}
