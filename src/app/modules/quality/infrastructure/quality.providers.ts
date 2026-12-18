import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetQualityPageUseCase } from '../application/use-cases/get-quality-page.use-case';
import { ManagedQualityPageRepository } from '../domain/ports/managed-quality-page.repository';
import { QualityPageRepository } from '../domain/ports/quality-page.repository';
import { HttpManagedQualityPageRepository } from './adapters/http-managed-quality-page.repository';
import { StaticQualityPageRepository } from './adapters/static-quality-page.repository';

/**
 * Composition root de "Our Quality Standards": puerto → adaptador. Se registra en la ruta /quality.
 * Textos e imágenes se editan desde admin-web; el estático es el respaldo.
 */
export function provideQualityPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: QualityPageRepository, useClass: StaticQualityPageRepository },
    { provide: ManagedQualityPageRepository, useClass: HttpManagedQualityPageRepository },
    {
      provide: GetQualityPageUseCase,
      useFactory: (repo: QualityPageRepository, managed: ManagedQualityPageRepository) => new GetQualityPageUseCase(repo, managed),
      deps: [QualityPageRepository, ManagedQualityPageRepository],
    },
  ]);
}
