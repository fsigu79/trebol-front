import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { CatalogProduct } from '../../domain/models/catalog';
import { ProductDetail } from '../../domain/models/product-detail';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';

const TIMEOUT_MS = 8000;

/** Adaptador HTTP: GET {apiUrl}/products/catalog (público) → { products }; /products/catalog/:slug → detalle. */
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

  override async getBySlug(slug: string): Promise<ProductDetail | null> {
    try {
      return await firstValueFrom(
        this.http
          .get<Omit<ProductDetail, 'longDescription'> & { longDescription?: string | null }>(
            `${this.baseUrl}/products/catalog/${encodeURIComponent(slug)}`,
          )
          // A backend without the long description doesn't send it.
          .pipe(
            timeout(TIMEOUT_MS),
            map((detail) => ({
              ...detail,
              longDescription: detail.longDescription ?? null,
              // Un API anterior no envía stemsPerBunch.
              boxes: detail.boxes.map((b) => ({ ...b, stemsPerBunch: b.stemsPerBunch ?? null })),
            })),
          ),
      );
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 404) return null;
      throw error;
    }
  }
}
