import { QualityPageContent } from '../../domain/models/quality-page';
import { QualityPageRepository } from '../../domain/ports/quality-page.repository';

export class GetQualityPageUseCase {
  constructor(private readonly repository: QualityPageRepository) {}

  execute(): Promise<QualityPageContent> {
    return this.repository.get();
  }
}
