import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetHowToBuyPageUseCase } from '../application/use-cases/get-how-to-buy-page.use-case';
import { HowToBuyPageRepository } from '../domain/ports/how-to-buy-page.repository';
import { ManagedHowToBuyPageRepository } from '../domain/ports/managed-how-to-buy-page.repository';
import { HttpManagedHowToBuyPageRepository } from './adapters/http-managed-how-to-buy-page.repository';
import { StaticHowToBuyPageRepository } from './adapters/static-how-to-buy-page.repository';

/**
 * Composition root de "How to Buy": puerto → adaptador. Se registra en la ruta /how-to-buy.
 * Textos, pasos y banner se editan desde admin-web; el estático es el respaldo.
 */
export function provideHowToBuyPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: HowToBuyPageRepository, useClass: StaticHowToBuyPageRepository },
    { provide: ManagedHowToBuyPageRepository, useClass: HttpManagedHowToBuyPageRepository },
    {
      provide: GetHowToBuyPageUseCase,
      useFactory: (repo: HowToBuyPageRepository, managed: ManagedHowToBuyPageRepository) => new GetHowToBuyPageUseCase(repo, managed),
      deps: [HowToBuyPageRepository, ManagedHowToBuyPageRepository],
    },
  ]);
}
