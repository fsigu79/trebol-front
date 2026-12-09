import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { PublishedCategory } from '../../domain/models/products-menu';
import { CategoriesRepository } from '../../domain/ports/categories.repository';

/** Si el backend tarda más, el menú queda solo con "All Products". */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/categories/published (público) → { categories }. */
@Injectable()
export class HttpCategoriesRepository extends CategoriesRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override getPublished(): Promise<PublishedCategory[]> {
    return firstValueFrom(
      this.http.get<{ categories: PublishedCategory[] }>(`${this.baseUrl}/categories/published`).pipe(
        timeout(TIMEOUT_MS),
        map((body) => body.categories),
      ),
    );
  }
}
