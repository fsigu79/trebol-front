import { FarmPageContent, withManagedFarm } from '../../domain/models/farm-page';
import { FarmPageRepository } from '../../domain/ports/farm-page.repository';
import { ManagedFarmPageRepository } from '../../domain/ports/managed-farm-page.repository';

/** Contenido de "Our Farm": el por defecto con lo editado en el admin encima (si el backend falla, el por defecto). */
export class GetFarmPageUseCase {
  constructor(
    private readonly repository: FarmPageRepository,
    private readonly managed: ManagedFarmPageRepository,
  ) {}

  async execute(): Promise<FarmPageContent> {
    const [defaults, managed] = await Promise.all([this.repository.get(), this.managed.get().catch(() => null)]);
    return withManagedFarm(defaults, managed);
  }
}
