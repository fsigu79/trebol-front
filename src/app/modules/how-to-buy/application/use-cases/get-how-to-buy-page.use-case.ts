import { HowToBuyPageContent } from '../../domain/models/how-to-buy-page';
import { HowToBuyPageRepository } from '../../domain/ports/how-to-buy-page.repository';

export class GetHowToBuyPageUseCase {
  constructor(private readonly repository: HowToBuyPageRepository) {}

  execute(): Promise<HowToBuyPageContent> {
    return this.repository.get();
  }
}
