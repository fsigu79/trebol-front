import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG_BANNER, ManagedCatalogBanner } from '../../domain/models/catalog-banner';
import { CatalogBannerRepository } from '../../domain/ports/catalog-banner.repository';
import { GetCatalogBannerUseCase } from './get-catalog-banner.use-case';

const repo = (get: () => Promise<ManagedCatalogBanner>): CatalogBannerRepository => ({ get });

describe('GetCatalogBannerUseCase', () => {
  it('usa lo editado en el admin', async () => {
    const banner = await new GetCatalogBannerUseCase(
      repo(async () => ({ banner: { title: 'Our Flowers', subtitle: 'Farm-direct.' }, bannerImageUrl: 'http://cdn/b.jpg' })),
    ).execute();
    expect(banner).toEqual({ title: 'Our Flowers', subtitle: 'Farm-direct.', image: 'http://cdn/b.jpg' });
  });

  it('sin imagen propia, la imagen por defecto', async () => {
    const banner = await new GetCatalogBannerUseCase(
      repo(async () => ({ banner: { title: 'Our Flowers', subtitle: '' }, bannerImageUrl: null })),
    ).execute();
    expect(banner.image).toBe(DEFAULT_CATALOG_BANNER.image);
  });

  it('si el backend falla, el banner por defecto', async () => {
    const banner = await new GetCatalogBannerUseCase(repo(() => Promise.reject(new Error('down')))).execute();
    expect(banner).toEqual(DEFAULT_CATALOG_BANNER);
  });
});
