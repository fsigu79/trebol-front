import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetContactPageUseCase } from '../application/use-cases/get-contact-page.use-case';
import { ContactPageRepository } from '../domain/ports/contact-page.repository';
import { StaticContactPageRepository } from './adapters/static-contact-page.repository';

/** Composition root de "Contact Us": puerto → adaptador. Se registra en la ruta /contact. */
export function provideContactPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ContactPageRepository, useClass: StaticContactPageRepository },
    {
      provide: GetContactPageUseCase,
      useFactory: (repo: ContactPageRepository) => new GetContactPageUseCase(repo),
      deps: [ContactPageRepository],
    },
  ]);
}
