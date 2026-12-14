import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { SubmitQuoteUseCase } from '../application/use-cases/submit-quote.use-case';
import { QuoteRequestRepository } from '../domain/ports/quote-request.repository';
import { QuoteStorage } from '../domain/ports/quote.storage';
import { HttpQuoteRequestRepository } from './adapters/http-quote-request.repository';
import { LocalQuoteStorage } from './adapters/local-quote.storage';

/** Va en app.config: la lista de cotización se comparte entre header, catálogo, detalle y "Get Your Quote". */
export function provideQuote(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: QuoteStorage, useClass: LocalQuoteStorage },
    { provide: QuoteRequestRepository, useClass: HttpQuoteRequestRepository },
    {
      provide: SubmitQuoteUseCase,
      useFactory: (repository: QuoteRequestRepository) => new SubmitQuoteUseCase(repository),
      deps: [QuoteRequestRepository],
    },
  ]);
}
