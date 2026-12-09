/** Una línea de producto tal como la configura el admin. */
export interface ManagedProductLine {
  id: string;
  name: string;
  href: string;
  /** Texto del enlace, p. ej. "View products". */
  linkLabel: string;
  /** null = sin imagen propia: se usa la imagen por defecto del sitio. */
  imageUrl: string | null;
}

export interface ManagedProductLinesSection {
  title: string;
  text: string;
  /** Solo las activas, en el orden de la grilla. */
  lines: ManagedProductLine[];
}

/** Puerto: sección "Explore Our Product Lines" publicada (backend GET /site/home/product-lines). */
export abstract class ProductLinesContentRepository {
  abstract get(): Promise<ManagedProductLinesSection>;
}
