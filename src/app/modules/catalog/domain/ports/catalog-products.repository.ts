import { CatalogProduct } from '../models/catalog';

/** Puerto: productos del catálogo público (backend GET /products/catalog). */
export abstract class CatalogProductsRepository {
  /** Activos con foto, en el orden del admin. */
  abstract getAll(): Promise<CatalogProduct[]>;
}
