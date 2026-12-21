import { CatalogBanner, withManagedCatalogBanner } from '../../domain/models/catalog-banner';
import { CatalogBannerRepository } from '../../domain/ports/catalog-banner.repository';

/** Banner del catálogo: lo editado en el admin, o el por defecto si el backend falla. */
export class GetCatalogBannerUseCase {
  constructor(private readonly repository: CatalogBannerRepository) {}

  async execute(): Promise<CatalogBanner> {
    return withManagedCatalogBanner(await this.repository.get().catch(() => null));
  }
}
