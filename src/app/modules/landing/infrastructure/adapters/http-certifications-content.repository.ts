import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import {
  CertificationsContentRepository,
  ManagedCertifications,
} from '../../domain/ports/certifications-content.repository';

/** Si el backend tarda más, la página no espera: muestra la sección por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/home/certifications (público). */
@Injectable()
export class HttpCertificationsContentRepository extends CertificationsContentRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedCertifications> {
    return firstValueFrom(
      this.http.get<ManagedCertifications>(`${this.baseUrl}/site/home/certifications`).pipe(timeout(TIMEOUT_MS)),
    );
  }
}
