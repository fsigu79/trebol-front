import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetLegalDocumentUseCase } from '../application/use-cases/get-legal-document.use-case';
import { HttpLegalDocumentRepository } from './adapters/http-legal-document.repository';
import { StaticLegalDocumentRepository } from './adapters/static-legal-document.repository';

/**
 * Composition root de las páginas legales. Los textos se editan en admin-web (Página web › Legal);
 * si el backend falla, se usan los del adaptador estático. Se registra en cada ruta legal.
 */
export function provideLegalDocuments(): EnvironmentProviders {
  return makeEnvironmentProviders([
    HttpLegalDocumentRepository,
    {
      provide: GetLegalDocumentUseCase,
      useFactory: (managed: HttpLegalDocumentRepository) =>
        new GetLegalDocumentUseCase(managed, new StaticLegalDocumentRepository()),
      deps: [HttpLegalDocumentRepository],
    },
  ]);
}
