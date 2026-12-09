import { ContactRequest, ContactRequestProps } from '../../domain/models/contact-request';
import { ContactRepository } from '../../domain/ports/contact.repository';

/** Caso de uso: validar y enviar una solicitud de contacto. Sin dependencias de Angular. */
export class SendContactRequestUseCase {
  constructor(private readonly repository: ContactRepository) {}

  async execute(input: ContactRequestProps): Promise<void> {
    const request = ContactRequest.create(input);
    await this.repository.send(request);
  }
}
