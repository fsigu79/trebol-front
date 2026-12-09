import { CatalogProduct } from '../../domain/models/catalog';
import { PublishedCategory } from '../../domain/models/products-menu';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';
import { CategoriesRepository } from '../../domain/ports/categories.repository';

export interface CatalogData {
  products: CatalogProduct[];
  categories: PublishedCategory[];
}

/**
 * Trae lo que necesita la página "All Products". Filtrar, ordenar y paginar se hace en el dominio
 * (`buildCatalogPage`), así cambiar de filtro no vuelve a llamar al backend.
 * Si fallan las categorías, la página sigue (sin la lista); si fallan los productos, es un error.
 */
export class GetCatalogUseCase {
  constructor(
    private readonly products: CatalogProductsRepository,
    private readonly categories: CategoriesRepository,
  ) {}

  async execute(): Promise<CatalogData> {
    const [products, categories] = await Promise.all([
      this.products.getAll(),
      this.categories.getPublished().catch(() => [] as PublishedCategory[]),
    ]);
    return { products, categories };
  }
}
