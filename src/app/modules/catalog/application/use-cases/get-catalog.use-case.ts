import { CatalogProduct } from '../../domain/models/catalog';
import { PublishedMenu, sectionNameByCategory } from '../../domain/models/products-menu';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';
import { CategoriesRepository } from '../../domain/ports/categories.repository';

/** Categoría para los filtros de la página, con el nombre de su sección del menú (si tiene). */
export interface CatalogCategory {
  name: string;
  section: string | null;
}

export interface CatalogData {
  products: CatalogProduct[];
  categories: CatalogCategory[];
}

const EMPTY_MENU: PublishedMenu = { categories: [], sections: [] };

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
    const [products, menu] = await Promise.all([
      this.products.getAll(),
      this.categories.getPublished().catch(() => EMPTY_MENU),
    ]);
    const sections = sectionNameByCategory(menu);
    return {
      products,
      categories: menu.categories.map((c) => ({ name: c.name, section: sections.get(c.id) ?? null })),
    };
  }
}
