import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { SendContactRequestUseCase } from '../application/use-cases/send-contact-request.use-case';
import { ContactRepository } from '../domain/ports/contact.repository';
import { HttpContactRepository } from './adapters/http-contact.repository';
import { InMemoryContactRepository } from './adapters/in-memory-contact.repository';

/** Composition root del módulo contact: conecta puertos con adaptadores. */
export function provideContact(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: ContactRepository,
      useClass: environment.useMocks ? InMemoryContactRepository : HttpContactRepository,
    },
    {
      provide: SendContactRequestUseCase,
      useFactory: (repo: ContactRepository) => new SendContactRequestUseCase(repo),
      deps: [ContactRepository],
    },
  ]);
}
