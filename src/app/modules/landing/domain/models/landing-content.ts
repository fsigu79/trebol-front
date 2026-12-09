export interface Link {
  label: string;
  href: string;
}

export interface HeroSection {
  title: string;
  text: string;
  image: string;
  primaryCta: Link;
  secondaryCta: Link;
}

export interface ValueProposition {
  /** Nombre del ícono (Phosphor), p. ej. 'flower-tulip'. */
  icon: string;
  title: string;
  text: string;
}

export interface ProductLine {
  name: string;
  image: string;
  href: string;
  /** Texto del enlace de la tarjeta, p. ej. "View products". */
  linkLabel: string;
}

export interface ProductLinesSection {
  title: string;
  text: string;
  /** Se muestran en una grilla de 3 columnas: [alta] [2 apiladas] [alta]. */
  lines: ProductLine[];
}

export interface Product {
  name: string;
  image: string;
  href: string;
}

export interface BestSellersSection {
  title: string;
  viewAll: Link;
  products: Product[];
}

export interface OriginSection {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  cta: Link;
}

export interface Certification {
  name: string;
  text: string;
}

export interface CertificationsSection {
  title: string;
  intro: string;
  image: string;
  cta: Link;
  certifications: Certification[];
}

export interface ImportPath {
  title: string;
  text: string;
}

export interface HowToBuySection {
  title: string;
  text: string;
  image: string;
  paths: ImportPath[];
  cta: Link;
}

export interface ClosingSection {
  title: string;
  text: string;
  faq: Link;
  primaryCta: Link;
  secondaryCta: Link;
}

export interface LandingContent {
  /** Slides del carrusel del hero (al menos uno). */
  heroSlides: HeroSection[];
  valuePropositions: ValueProposition[];
  productLines: ProductLinesSection;
  bestSellers: BestSellersSection;
  origin: OriginSection;
  certifications: CertificationsSection;
  howToBuy: HowToBuySection;
  closing: ClosingSection;
}
