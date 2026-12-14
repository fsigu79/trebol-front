import { FaqPageContent } from '../../domain/models/faq-page';
import { FaqPageRepository } from '../../domain/ports/faq-page.repository';

export class GetFaqPageUseCase {
  constructor(private readonly repository: FaqPageRepository) {}

  execute(): Promise<FaqPageContent> {
    return this.repository.get();
  }
}
