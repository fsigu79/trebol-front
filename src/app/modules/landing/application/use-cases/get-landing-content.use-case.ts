import {
  BestSellersSection,
  CertificationsSection,
  HeroSection,
  HowToBuySection,
  LandingContent,
  OriginSection,
  ProductLinesSection,
} from '../../domain/models/landing-content';
import {
  CertificationsContentRepository,
  ManagedCertifications,
} from '../../domain/ports/certifications-content.repository';
import { HowToBuyContentRepository, ManagedHowToBuy } from '../../domain/ports/how-to-buy-content.repository';
import { HeroContentRepository, ManagedHeroSlide } from '../../domain/ports/hero-content.repository';
import { LandingContentRepository } from '../../domain/ports/landing-content.repository';
import { ManagedOrigin, OriginContentRepository } from '../../domain/ports/origin-content.repository';
import {
  ManagedProductLinesSection,
  ProductLinesContentRepository,
} from '../../domain/ports/product-lines-content.repository';
import { productPath } from '@modules/catalog/domain/models/product-detail';
import { ManagedProduct, ProductsContentRepository } from '../../domain/ports/products-content.repository';

/**
 * Arma el contenido de la home. El hero y las líneas de producto vienen del admin (backend);
 * si el backend no responde o no hay contenido activo, se usa el contenido por defecto:
 * la landing nunca se cae.
 */
export class GetLandingContentUseCase {
  constructor(
    private readonly repository: LandingContentRepository,
    private readonly heroes: HeroContentRepository,
    private readonly productLines: ProductLinesContentRepository,
    private readonly products: ProductsContentRepository,
    private readonly origin: OriginContentRepository,
    private readonly certifications: CertificationsContentRepository,
    private readonly howToBuy: HowToBuyContentRepository,
  ) {}

  async execute(): Promise<LandingContent> {
    const [content, slides, lines, products, origin, certifications, howToBuy] = await Promise.all([
      this.repository.get(),
      this.heroes.getSlides().catch(() => [] as ManagedHeroSlide[]),
      this.productLines.get().catch(() => null),
      this.products.getPublished().catch(() => [] as ManagedProduct[]),
      this.origin.get().catch(() => null),
      this.certifications.get().catch(() => null),
      this.howToBuy.get().catch(() => null),
    ]);
    const fallbackImage = content.heroSlides[0]?.image ?? '';
    return {
      ...content,
      heroSlides: slides.length ? slides.map((slide) => toSection(slide, fallbackImage)) : content.heroSlides,
      productLines: lines ? mergeProductLines(content.productLines, lines) : content.productLines,
      bestSellers: products.length ? withProducts(content.bestSellers, products) : content.bestSellers,
      origin: origin ? toOrigin(content.origin, origin) : content.origin,
      certifications: certifications?.items.length
        ? toCertifications(content.certifications, certifications)
        : content.certifications,
      howToBuy: howToBuy?.items.length ? toHowToBuy(content.howToBuy, howToBuy) : content.howToBuy,
    };
  }
}

function toSection(slide: ManagedHeroSlide, fallbackImage: string): HeroSection {
  return {
    title: slide.title,
    text: slide.text,
    image: slide.imageUrl ?? fallbackImage,
    primaryCta: slide.primaryCta,
    secondaryCta: slide.secondaryCta,
  };
}

/** Título y texto del admin; sin líneas activas se conservan las por defecto. */
function mergeProductLines(defaults: ProductLinesSection, managed: ManagedProductLinesSection): ProductLinesSection {
  return {
    title: managed.title || defaults.title,
    text: managed.text || defaults.text,
    lines: managed.lines.length
      ? managed.lines.map((line, i) => ({
          name: line.name,
          href: line.href,
          linkLabel: line.linkLabel,
          // Sin imagen propia: la imagen por defecto del mismo lugar de la grilla.
          image: line.imageUrl ?? defaults.lines[i]?.image ?? defaults.lines[0]?.image ?? '',
        }))
      : defaults.lines,
  };
}

/** Los productos activos del admin, en su orden; título y "View all" se mantienen. */
function withProducts(defaults: BestSellersSection, products: ManagedProduct[]): BestSellersSection {
  return {
    ...defaults,
    // Cada tarjeta lleva al detalle del producto: /<categoría>/<slug>.
    products: products.map((product) => ({
      name: product.name,
      image: product.imageUrl,
      href: productPath({ slug: product.slug, category: product.category ? { name: product.category } : null }),
    })),
  };
}

/** Texto y botón del admin; sin imagen propia se usa la del sitio. */
function toOrigin(defaults: OriginSection, managed: ManagedOrigin): OriginSection {
  return {
    eyebrow: managed.eyebrow,
    title: managed.title,
    text: managed.text,
    cta: { label: managed.cta.label, href: managed.cta.href },
    image: managed.imageUrl ?? defaults.image,
  };
}

/** Texto, botón y lista del admin; sin imagen propia se usa la del sitio. */
function toCertifications(defaults: CertificationsSection, managed: ManagedCertifications): CertificationsSection {
  return {
    title: managed.title,
    intro: managed.intro,
    cta: { label: managed.cta.label, href: managed.cta.href },
    certifications: managed.items.map((item) => ({ name: item.name, text: item.text })),
    image: managed.imageUrl ?? defaults.image,
  };
}

/** Texto, botón y caminos del admin; sin imagen propia se usa la del sitio. */
function toHowToBuy(defaults: HowToBuySection, managed: ManagedHowToBuy): HowToBuySection {
  return {
    title: managed.title,
    text: managed.text,
    cta: { label: managed.cta.label, href: managed.cta.href },
    paths: managed.items.map((item) => ({ title: item.title, text: item.text })),
    image: managed.imageUrl ?? defaults.image,
  };
}
