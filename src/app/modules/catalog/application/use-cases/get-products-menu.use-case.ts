import { ProductsMenuSection, buildProductsMenu } from '../../domain/models/products-menu';
import { CategoriesRepository } from '../../domain/ports/categories.repository';

/** Menú "Products" del header. Si el backend falla, queda vacío (Products es un enlace a Shop all): el header nunca se cae. */
export class GetProductsMenuUseCase {
  constructor(private readonly categories: CategoriesRepository) {}

  async execute(): Promise<ProductsMenuSection[]> {
    try {
      return buildProductsMenu(await this.categories.getPublished());
    } catch {
      return [];
    }
  }
}
