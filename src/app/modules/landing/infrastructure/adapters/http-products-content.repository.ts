import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedProduct, ProductsContentRepository } from '../../domain/ports/products-content.repository';

/** Si el backend tarda más, la página no espera: muestra los productos por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/products/published (público) → { products }. */
@Injectable()
export class HttpProductsContentRepository extends ProductsContentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override getPublished(): Promise<ManagedProduct[]> {
    return firstValueFrom(
      this.http.get<{ products: ManagedProduct[] }>(`${this.baseUrl}/products/published`).pipe(
        timeout(TIMEOUT_MS),
        map((body) => body.products),
      ),
    );
  }
}
