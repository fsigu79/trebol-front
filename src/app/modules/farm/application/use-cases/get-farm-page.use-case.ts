import { FarmPageContent } from '../../domain/models/farm-page';
import { FarmPageRepository } from '../../domain/ports/farm-page.repository';

export class GetFarmPageUseCase {
  constructor(private readonly repository: FarmPageRepository) {}

  execute(): Promise<FarmPageContent> {
    return this.repository.get();
  }
}
