import { ContactPageContent } from '../../domain/models/contact-page';
import { ContactPageRepository } from '../../domain/ports/contact-page.repository';

/** Trae el contenido de "Contact Us". El envío del formulario lo hace el módulo quote (tipo "contact"). */
export class GetContactPageUseCase {
  constructor(private readonly repository: ContactPageRepository) {}

  execute(): Promise<ContactPageContent> {
    return this.repository.get();
  }
}
