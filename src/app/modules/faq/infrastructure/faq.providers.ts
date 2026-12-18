import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetFaqPageUseCase } from '../application/use-cases/get-faq-page.use-case';
import { FaqPageRepository } from '../domain/ports/faq-page.repository';
import { ManagedFaqPageRepository } from '../domain/ports/managed-faq-page.repository';
import { HttpManagedFaqPageRepository } from './adapters/http-managed-faq-page.repository';
import { StaticFaqPageRepository } from './adapters/static-faq-page.repository';

/**
 * Composition root de las preguntas frecuentes: puerto → adaptador. Se registra en la ruta /faq.
 * Banner, secciones y cierre se editan desde admin-web; el estático es el respaldo.
 */
export function provideFaqPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: FaqPageRepository, useClass: StaticFaqPageRepository },
    { provide: ManagedFaqPageRepository, useClass: HttpManagedFaqPageRepository },
    {
      provide: GetFaqPageUseCase,
      useFactory: (repo: FaqPageRepository, managed: ManagedFaqPageRepository) => new GetFaqPageUseCase(repo, managed),
      deps: [FaqPageRepository, ManagedFaqPageRepository],
    },
  ]);
}
