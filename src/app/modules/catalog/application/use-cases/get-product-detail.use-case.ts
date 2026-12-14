import { ProductDetail } from '../../domain/models/product-detail';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Detalle de un producto por su slug. null = no existe (la página muestra "no encontrado"). */
export class GetProductDetailUseCase {
  constructor(private readonly products: CatalogProductsRepository) {}

  async execute(slug: string): Promise<ProductDetail | null> {
    const normalized = slug.trim().toLowerCase();
    // Un slug con otro formato no puede existir: no hace falta preguntarle al backend.
    if (!SLUG.test(normalized) || normalized.length > 120) return null;
    return this.products.getBySlug(normalized);
  }
}
