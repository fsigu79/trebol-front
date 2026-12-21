import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedCatalogBanner } from '../../domain/models/catalog-banner';
import { CatalogBannerRepository } from '../../domain/ports/catalog-banner.repository';

/** Si el backend tarda más, la página no espera: muestra el banner por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/catalog (público). */
@Injectable()
export class HttpCatalogBannerRepository extends CatalogBannerRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedCatalogBanner> {
    return firstValueFrom(this.http.get<ManagedCatalogBanner>(`${this.baseUrl}/site/catalog`).pipe(timeout(TIMEOUT_MS)));
  }
}
