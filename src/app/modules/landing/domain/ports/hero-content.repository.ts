import { Link } from '../models/landing-content';

/** Un slide del hero tal como lo configura el admin. */
export interface ManagedHeroSlide {
  id: string;
  title: string;
  text: string;
  /** null = sin imagen propia: se usa la imagen por defecto del sitio. */
  imageUrl: string | null;
  primaryCta: Link;
  secondaryCta: Link;
}

/** Puerto: de dónde vienen los slides publicados del hero (backend GET /site/home/hero). */
export abstract class HeroContentRepository {
  /** Solo los activos, en el orden del carrusel. */
  abstract getSlides(): Promise<ManagedHeroSlide[]>;
}
