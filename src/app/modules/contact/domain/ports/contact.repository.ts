import { ContactRequest } from '../models/contact-request';

/**
 * Puerto de salida. Es una clase abstracta (no interface) para que Angular
 * pueda usarla como token de inyección.
 */
export abstract class ContactRepository {
  abstract send(request: ContactRequest): Promise<void>;
}
