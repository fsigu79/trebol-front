import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { HowToBuyContentRepository, ManagedHowToBuy } from '../../domain/ports/how-to-buy-content.repository';

/** Si el backend tarda más, la página no espera: muestra la sección por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/home/how-to-buy (público). */
@Injectable()
export class HttpHowToBuyContentRepository extends HowToBuyContentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedHowToBuy> {
    return firstValueFrom(
      this.http.get<ManagedHowToBuy>(`${this.baseUrl}/site/home/how-to-buy`).pipe(timeout(TIMEOUT_MS)),
    );
  }
}
