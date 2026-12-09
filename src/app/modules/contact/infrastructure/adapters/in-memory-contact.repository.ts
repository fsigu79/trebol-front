import { Injectable } from '@angular/core';
import { ContactRequest } from '../../domain/models/contact-request';
import { ContactRepository } from '../../domain/ports/contact.repository';

/** Adaptador para desarrollo/tests: no llama al backend. */
@Injectable()
export class InMemoryContactRepository extends ContactRepository {
  readonly sent: ContactRequest[] = [];

  override async send(request: ContactRequest): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    this.sent.push(request);
    console.info('[InMemoryContactRepository] solicitud recibida', request.toPrimitives());
  }
}
