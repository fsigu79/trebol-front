import { ALL_PRODUCTS_LINK, ProductsMenuLink, buildProductsMenu } from '../../domain/models/products-menu';
import { CategoriesRepository } from '../../domain/ports/categories.repository';

/** Submenú "Products" del header. Si el backend falla, queda solo "All Products": el header nunca se cae. */
export class GetProductsMenuUseCase {
  constructor(private readonly categories: CategoriesRepository) {}

  async execute(): Promise<ProductsMenuLink[]> {
    try {
      return buildProductsMenu(await this.categories.getPublished());
    } catch {
      return [ALL_PRODUCTS_LINK];
    }
  }
}
