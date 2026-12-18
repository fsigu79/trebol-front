import { QualityPageContent, withManagedQuality } from '../../domain/models/quality-page';
import { ManagedQualityPageRepository } from '../../domain/ports/managed-quality-page.repository';
import { QualityPageRepository } from '../../domain/ports/quality-page.repository';

/** Contenido de "Our Quality Standards": el por defecto con lo editado en el admin encima (si el backend falla, el por defecto). */
export class GetQualityPageUseCase {
  constructor(
    private readonly repository: QualityPageRepository,
    private readonly managed: ManagedQualityPageRepository,
  ) {}

  async execute(): Promise<QualityPageContent> {
    const [defaults, managed] = await Promise.all([this.repository.get(), this.managed.get().catch(() => null)]);
    return withManagedQuality(defaults, managed);
  }
}
