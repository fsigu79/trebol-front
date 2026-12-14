import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetHowToBuyPageUseCase } from '../application/use-cases/get-how-to-buy-page.use-case';
import { HowToBuyPageRepository } from '../domain/ports/how-to-buy-page.repository';
import { StaticHowToBuyPageRepository } from './adapters/static-how-to-buy-page.repository';

/** Composition root de "How to Buy": puerto → adaptador. Se registra en la ruta /how-to-buy. */
export function provideHowToBuyPage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: HowToBuyPageRepository, useClass: StaticHowToBuyPageRepository },
    {
      provide: GetHowToBuyPageUseCase,
      useFactory: (repo: HowToBuyPageRepository) => new GetHowToBuyPageUseCase(repo),
      deps: [HowToBuyPageRepository],
    },
  ]);
}
