import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetQualityPageUseCase } from '../application/use-cases/get-quality-page.use-case';
import { QualityPageRepository } from '../domain/ports/quality-page.repository';
import { StaticQualityPageRepository } from './adapters/static-quality-page.repository';

/** Composition root de "Our Quality Standards": puerto → adaptador. Se registra en la ruta /quality. */
export function provideQualityPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: QualityPageRepository, useClass: StaticQualityPageRepository },
    {
      provide: GetQualityPageUseCase,
      useFactory: (repo: QualityPageRepository) => new GetQualityPageUseCase(repo),
      deps: [QualityPageRepository],
    },
  ]);
}
