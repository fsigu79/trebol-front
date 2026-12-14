import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetFaqPageUseCase } from '../application/use-cases/get-faq-page.use-case';
import { FaqPageRepository } from '../domain/ports/faq-page.repository';
import { StaticFaqPageRepository } from './adapters/static-faq-page.repository';

/** Composition root de las preguntas frecuentes: puerto → adaptador. Se registra en la ruta /faq. */
export function provideFaqPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: FaqPageRepository, useClass: StaticFaqPageRepository },
    {
      provide: GetFaqPageUseCase,
      useFactory: (repo: FaqPageRepository) => new GetFaqPageUseCase(repo),
      deps: [FaqPageRepository],
    },
  ]);
}
