/** Un producto publicado desde el admin (activo y con al menos una foto). */
export interface ManagedProduct {
  id: string;
  /** Para la URL del detalle: /<categoría>/<slug>. */
  slug: string;
  name: string;
  /** Nombre de su categoría (activa), o null. */
  category: string | null;
  /** La foto principal. */
  imageUrl: string;
  /** Todas sus fotos, en orden (la primera es `imageUrl`). */
  images: string[];
}

/** Puerto: productos publicados para "Best Sellers" (backend GET /products/published). */
export abstract class ProductsContentRepository {
  /** Solo los activos, en el orden del admin. */
  abstract getPublished(): Promise<ManagedProduct[]>;
}
