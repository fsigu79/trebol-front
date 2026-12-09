import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { HeroContentRepository, ManagedHeroSlide } from '../../domain/ports/hero-content.repository';

/** Si el backend tarda más, la página no espera: muestra el hero por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/home/hero (público) → { slides }. */
@Injectable()
export class HttpHeroContentRepository extends HeroContentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override getSlides(): Promise<ManagedHeroSlide[]> {
    return firstValueFrom(
      this.http.get<{ slides: ManagedHeroSlide[] }>(`${this.baseUrl}/site/home/hero`).pipe(
        timeout(TIMEOUT_MS),
        map((body) => body.slides),
      ),
    );
  }
}
