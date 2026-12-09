import { ImportPath, Link } from '../models/landing-content';

/** "How to buy" tal como lo configura el admin. */
export interface ManagedHowToBuy {
  title: string;
  text: string;
  cta: Link;
  items: ImportPath[];
  /** null = sin imagen propia: se usa la imagen por defecto del sitio. */
  imageUrl: string | null;
}

/** Puerto: sección "How to buy" publicada (backend GET /site/home/how-to-buy). */
export abstract class HowToBuyContentRepository {
  abstract get(): Promise<ManagedHowToBuy>;
}
