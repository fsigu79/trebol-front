import { ContactPageContent, withManagedContent } from '../../domain/models/contact-page';
import { ContactPageRepository } from '../../domain/ports/contact-page.repository';
import { ManagedContactPageRepository } from '../../domain/ports/managed-contact-page.repository';

/**
 * Trae el contenido de "Contact Us": el por defecto con lo editado en el admin encima
 * (si el backend falla, el por defecto). El envío del formulario lo hace el módulo quote (tipo "contact").
 */
export class GetContactPageUseCase {
  constructor(
    private readonly repository: ContactPageRepository,
    private readonly managed: ManagedContactPageRepository,
  ) {}

  async execute(): Promise<ContactPageContent> {
    const [defaults, managed] = await Promise.all([this.repository.get(), this.managed.get().catch(() => null)]);
    return withManagedContent(defaults, managed);
  }
}
