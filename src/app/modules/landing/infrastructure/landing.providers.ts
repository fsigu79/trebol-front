import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetLandingContentUseCase } from '../application/use-cases/get-landing-content.use-case';
import { CertificationsContentRepository } from '../domain/ports/certifications-content.repository';
import { HowToBuyContentRepository } from '../domain/ports/how-to-buy-content.repository';
import { HeroContentRepository } from '../domain/ports/hero-content.repository';
import { LandingContentRepository } from '../domain/ports/landing-content.repository';
import { OriginContentRepository } from '../domain/ports/origin-content.repository';
import { ProductLinesContentRepository } from '../domain/ports/product-lines-content.repository';
import { ProductsContentRepository } from '../domain/ports/products-content.repository';
import { HttpCertificationsContentRepository } from './adapters/http-certifications-content.repository';
import { HttpHowToBuyContentRepository } from './adapters/http-how-to-buy-content.repository';
import { HttpHeroContentRepository } from './adapters/http-hero-content.repository';
import { HttpOriginContentRepository } from './adapters/http-origin-content.repository';
import { HttpProductLinesContentRepository } from './adapters/http-product-lines-content.repository';
import { HttpProductsContentRepository } from './adapters/http-products-content.repository';
import { StaticLandingContentRepository } from './adapters/static-landing-content.repository';

export function provideLanding(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: LandingContentRepository, useClass: StaticLandingContentRepository },
    // El hero, las líneas de producto, los productos, Our Origin, las certificaciones y How to buy
    // se editan desde admin-web. Si el backend falla,
    // se usa el contenido del adaptador estático.
    { provide: HeroContentRepository, useClass: HttpHeroContentRepository },
    { provide: ProductLinesContentRepository, useClass: HttpProductLinesContentRepository },
    { provide: ProductsContentRepository, useClass: HttpProductsContentRepository },
    { provide: OriginContentRepository, useClass: HttpOriginContentRepository },
    { provide: CertificationsContentRepository, useClass: HttpCertificationsContentRepository },
    { provide: HowToBuyContentRepository, useClass: HttpHowToBuyContentRepository },
    {
      provide: GetLandingContentUseCase,
      useFactory: (
        repo: LandingContentRepository,
        heroes: HeroContentRepository,
        productLines: ProductLinesContentRepository,
        products: ProductsContentRepository,
        origin: OriginContentRepository,
        certifications: CertificationsContentRepository,
        howToBuy: HowToBuyContentRepository,
      ) => new GetLandingContentUseCase(repo, heroes, productLines, products, origin, certifications, howToBuy),
      deps: [
        LandingContentRepository,
        HeroContentRepository,
        ProductLinesContentRepository,
        ProductsContentRepository,
        OriginContentRepository,
        CertificationsContentRepository,
        HowToBuyContentRepository,
      ],
    },
  ]);
}
