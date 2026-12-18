import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetFarmPageUseCase } from '../application/use-cases/get-farm-page.use-case';
import { FarmPageRepository } from '../domain/ports/farm-page.repository';
import { ManagedFarmPageRepository } from '../domain/ports/managed-farm-page.repository';
import { HttpManagedFarmPageRepository } from './adapters/http-managed-farm-page.repository';
import { StaticFarmPageRepository } from './adapters/static-farm-page.repository';

/**
 * Composition root de "Our Farm": puerto → adaptador. Se registra en la ruta /our-farm.
 * Textos, imágenes y videos se editan desde admin-web; el estático es el respaldo.
 */
export function provideFarmPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: FarmPageRepository, useClass: StaticFarmPageRepository },
    { provide: ManagedFarmPageRepository, useClass: HttpManagedFarmPageRepository },
    {
      provide: GetFarmPageUseCase,
      useFactory: (repo: FarmPageRepository, managed: ManagedFarmPageRepository) => new GetFarmPageUseCase(repo, managed),
      deps: [FarmPageRepository, ManagedFarmPageRepository],
    },
  ]);
}
