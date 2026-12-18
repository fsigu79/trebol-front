import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ManagedContactPage } from '../../domain/models/contact-page';
import { ManagedContactPageRepository } from '../../domain/ports/managed-contact-page.repository';

/** Si el backend tarda más, la página no espera: muestra el contenido por defecto. */
const TIMEOUT_MS = 3000;

/** Adaptador HTTP: GET {apiUrl}/site/contact (público). */
@Injectable()
export class HttpManagedContactPageRepository extends ManagedContactPageRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override get(): Promise<ManagedContactPage> {
    return firstValueFrom(this.http.get<ManagedContactPage>(`${this.baseUrl}/site/contact`).pipe(timeout(TIMEOUT_MS)));
  }
}
