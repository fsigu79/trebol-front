import { FaqPageContent, withManagedFaq } from '../../domain/models/faq-page';
import { FaqPageRepository } from '../../domain/ports/faq-page.repository';
import { ManagedFaqPageRepository } from '../../domain/ports/managed-faq-page.repository';

/** Contenido de las preguntas frecuentes: el por defecto con lo editado en el admin encima (si el backend falla, el por defecto). */
export class GetFaqPageUseCase {
  constructor(
    private readonly repository: FaqPageRepository,
    private readonly managed: ManagedFaqPageRepository,
  ) {}

  async execute(): Promise<FaqPageContent> {
    const [defaults, managed] = await Promise.all([this.repository.get(), this.managed.get().catch(() => null)]);
    return withManagedFaq(defaults, managed);
  }
}
