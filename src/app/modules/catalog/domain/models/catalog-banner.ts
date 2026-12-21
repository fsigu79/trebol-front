/**
 * Banner del catálogo (/shop-all y cada categoría). El título es el de "All Products";
 * con una categoría o una búsqueda la página muestra ese nombre, con la misma bajada e imagen.
 */
export interface CatalogBanner {
  title: string;
  subtitle: string;
  image: string;
}

/** Lo editado en el admin (GET /site/catalog). bannerImageUrl null = la imagen por defecto. */
export interface ManagedCatalogBanner {
  banner: { title: string; subtitle: string };
  bannerImageUrl: string | null;
}

export const DEFAULT_CATALOG_BANNER: CatalogBanner = {
  title: 'All Products',
  subtitle: 'Browse our roses, bouquets, flowers and greenery, and build your quote list.',
  image: 'images/catalog-banner.jpg',
};

/** El banner por defecto con lo editado en el admin encima. */
export function withManagedCatalogBanner(managed: ManagedCatalogBanner | null): CatalogBanner {
  if (!managed?.banner?.title) return DEFAULT_CATALOG_BANNER;
  return {
    title: managed.banner.title,
    subtitle: managed.banner.subtitle,
    image: managed.bannerImageUrl ?? DEFAULT_CATALOG_BANNER.image,
  };
}
