import { Certification, Link } from '../models/landing-content';

/** La sección de certificaciones tal como la configura el admin. */
export interface ManagedCertifications {
  title: string;
  intro: string;
  cta: Link;
  items: Certification[];
  /** null = sin imagen propia: se usa la imagen por defecto del sitio. */
  imageUrl: string | null;
}

/** Puerto: sección de certificaciones publicada (backend GET /site/home/certifications). */
export abstract class CertificationsContentRepository {
  abstract get(): Promise<ManagedCertifications>;
}
