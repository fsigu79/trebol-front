import { CatalogProduct } from '../models/catalog';
import { ProductDetail } from '../models/product-detail';

/** Puerto: productos del catálogo público (backend GET /products/catalog). */
export abstract class CatalogProductsRepository {
  /** Activos con foto, en el orden del admin. */
  abstract getAll(): Promise<CatalogProduct[]>;
  /** Un producto publicado por su slug; null si no existe o no está publicado. */
  abstract getBySlug(slug: string): Promise<ProductDetail | null>;
}
