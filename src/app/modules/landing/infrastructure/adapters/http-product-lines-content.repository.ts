import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import {
  ManagedProductLinesSection,
  ProductLinesContentRepository,
} from '../../domain/ports/product-lines-content.repository';

/** Si el backend tarda más, la página no espera: muestra las líneas por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/home/product-lines (público) → { title, text, lines }. */
@Injectable()
export class HttpProductLinesContentRepository extends ProductLinesContentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedProductLinesSection> {
    return firstValueFrom(
      this.http.get<ManagedProductLinesSection>(`${this.baseUrl}/site/home/product-lines`).pipe(timeout(TIMEOUT_MS)),
    );
  }
}
