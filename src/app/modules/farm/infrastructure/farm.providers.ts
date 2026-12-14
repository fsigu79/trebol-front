import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetFarmPageUseCase } from '../application/use-cases/get-farm-page.use-case';
import { FarmPageRepository } from '../domain/ports/farm-page.repository';
import { StaticFarmPageRepository } from './adapters/static-farm-page.repository';

/** Composition root de "Our Farm": puerto → adaptador. Se registra en la ruta /our-farm. */
export function provideFarmPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: FarmPageRepository, useClass: StaticFarmPageRepository },
    {
      provide: GetFarmPageUseCase,
      useFactory: (repo: FarmPageRepository) => new GetFarmPageUseCase(repo),
      deps: [FarmPageRepository],
    },
  ]);
}
