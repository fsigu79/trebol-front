import { ManagedCatalogBanner } from '../models/catalog-banner';

/** Lo editado en el admin para el banner del catálogo. */
export abstract class CatalogBannerRepository {
  abstract get(): Promise<ManagedCatalogBanner>;
}
