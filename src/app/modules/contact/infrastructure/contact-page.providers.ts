import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetContactPageUseCase } from '../application/use-cases/get-contact-page.use-case';
import { ContactPageRepository } from '../domain/ports/contact-page.repository';
import { ManagedContactPageRepository } from '../domain/ports/managed-contact-page.repository';
import { HttpManagedContactPageRepository } from './adapters/http-managed-contact-page.repository';
import { StaticContactPageRepository } from './adapters/static-contact-page.repository';

/**
 * Composition root de "Contact Us": puerto → adaptador. Se registra en la ruta /contact.
 * Banner, equipo y horario se editan desde admin-web; el resto es el contenido estático.
 */
export function provideContactPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ContactPageRepository, useClass: StaticContactPageRepository },
    { provide: ManagedContactPageRepository, useClass: HttpManagedContactPageRepository },
    {
      provide: GetContactPageUseCase,
      useFactory: (repo: ContactPageRepository, managed: ManagedContactPageRepository) =>
        new GetContactPageUseCase(repo, managed),
      deps: [ContactPageRepository, ManagedContactPageRepository],
    },
  ]);
}
