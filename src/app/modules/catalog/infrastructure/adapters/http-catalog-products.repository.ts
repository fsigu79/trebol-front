import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { CatalogProduct } from '../../domain/models/catalog';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';

const TIMEOUT_MS = 8000;

/** Adaptador HTTP: GET {apiUrl}/products/catalog (público) → { products }. */
@Injectable()
export class HttpCatalogProductsRepository extends CatalogProductsRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override getAll(): Promise<CatalogProduct[]> {
    return firstValueFrom(
      this.http.get<{ products: CatalogProduct[] }>(`${this.baseUrl}/products/catalog`).pipe(
        timeout(TIMEOUT_MS),
        map((body) => body.products),
      ),
    );
  }
}
