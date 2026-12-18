import { HowToBuyPageContent, withManagedHowToBuy } from '../../domain/models/how-to-buy-page';
import { HowToBuyPageRepository } from '../../domain/ports/how-to-buy-page.repository';
import { ManagedHowToBuyPageRepository } from '../../domain/ports/managed-how-to-buy-page.repository';

/** Contenido de "How to Buy": el por defecto con lo editado en el admin encima (si el backend falla, el por defecto). */
export class GetHowToBuyPageUseCase {
  constructor(
    private readonly repository: HowToBuyPageRepository,
    private readonly managed: ManagedHowToBuyPageRepository,
  ) {}

  async execute(): Promise<HowToBuyPageContent> {
    const [defaults, managed] = await Promise.all([this.repository.get(), this.managed.get().catch(() => null)]);
    return withManagedHowToBuy(defaults, managed);
  }
}
