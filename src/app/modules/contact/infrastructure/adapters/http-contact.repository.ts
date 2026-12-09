import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '@core/config/api.config';
import { ContactRequest } from '../../domain/models/contact-request';
import { ContactRepository } from '../../domain/ports/contact.repository';

/** Adaptador HTTP: envía la solicitud al backend (POST {apiUrl}/contact). */
@Injectable()
export class HttpContactRepository extends ContactRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  override async send(request: ContactRequest): Promise<void> {
    await firstValueFrom(this.http.post<void>(`${this.baseUrl}/contact`, request.toPrimitives()));
  }
}
