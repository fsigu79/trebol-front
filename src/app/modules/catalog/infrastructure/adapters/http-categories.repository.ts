import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { PublishedCategory, PublishedMenu, PublishedSection } from '../../domain/models/products-menu';
import { CategoriesRepository } from '../../domain/ports/categories.repository';

/** Si el backend tarda más, "Products" queda como enlace simple a Shop all. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/categories/published (público) → { categories, sections }. */
@Injectable()
export class HttpCategoriesRepository extends CategoriesRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override getPublished(): Promise<PublishedMenu> {
    return firstValueFrom(
      this.http
        .get<{ categories: PublishedCategory[]; sections?: PublishedSection[] }>(`${this.baseUrl}/categories/published`)
        .pipe(
          timeout(TIMEOUT_MS),
          // Un backend anterior no manda secciones: el menú queda vacío y Products es un enlace simple.
          map((body) => ({ categories: body.categories ?? [], sections: body.sections ?? [] })),
        ),
    );
  }
}
