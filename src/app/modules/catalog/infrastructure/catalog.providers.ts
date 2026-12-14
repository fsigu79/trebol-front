import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GetCatalogUseCase } from '../application/use-cases/get-catalog.use-case';
import { GetProductDetailUseCase } from '../application/use-cases/get-product-detail.use-case';
import { GetProductsMenuUseCase } from '../application/use-cases/get-products-menu.use-case';
import { CatalogProductsRepository } from '../domain/ports/catalog-products.repository';
import { CategoriesRepository } from '../domain/ports/categories.repository';
import { HttpCatalogProductsRepository } from './adapters/http-catalog-products.repository';
import { HttpCategoriesRepository } from './adapters/http-categories.repository';

/** Va en app.config: el header (en todas las páginas) usa las categorías, y la página "All Products" el catálogo. */
export function provideCatalog(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: CategoriesRepository, useClass: HttpCategoriesRepository },
    {
      provide: GetProductsMenuUseCase,
      useFactory: (categories: CategoriesRepository) => new GetProductsMenuUseCase(categories),
      deps: [CategoriesRepository],
    },
    { provide: CatalogProductsRepository, useClass: HttpCatalogProductsRepository },
    {
      provide: GetCatalogUseCase,
      useFactory: (products: CatalogProductsRepository, categories: CategoriesRepository) =>
        new GetCatalogUseCase(products, categories),
      deps: [CatalogProductsRepository, CategoriesRepository],
    },
    {
      provide: GetProductDetailUseCase,
      useFactory: (products: CatalogProductsRepository) => new GetProductDetailUseCase(products),
      deps: [CatalogProductsRepository],
    },
  ]);
}
