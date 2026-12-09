import { Link } from '../models/landing-content';

/** "Our Origin" tal como lo configura el admin. */
export interface ManagedOrigin {
  eyebrow: string;
  title: string;
  text: string;
  cta: Link;
  /** null = sin imagen propia: se usa la imagen por defecto del sitio. */
  imageUrl: string | null;
}

/** Puerto: sección "Our Origin" publicada (backend GET /site/home/origin). */
export abstract class OriginContentRepository {
  abstract get(): Promise<ManagedOrigin>;
}
