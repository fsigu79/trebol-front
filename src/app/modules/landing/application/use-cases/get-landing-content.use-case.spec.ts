import { LandingContent } from '../../domain/models/landing-content';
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
import { ManagedProduct, ProductsContentRepository } from '../../domain/ports/products-content.repository';
import { GetLandingContentUseCase } from './get-landing-content.use-case';

const defaultHero = {
  title: 'Por defecto',
  text: 'Texto por defecto',
  image: 'images/hero.jpg',
  primaryCta: { label: 'A', href: '#a' },
  secondaryCta: { label: 'B', href: '#b' },
};
const defaultLines = {
  title: 'Líneas por defecto',
  text: 'Texto por defecto',
  lines: [
    { name: 'Roses', image: 'images/lines/roses.jpg', href: '#product-lines', linkLabel: 'View products' },
    { name: 'Bouquets', image: 'images/lines/bouquets.jpg', href: '#product-lines', linkLabel: 'View products' },
  ],
};
const defaultBestSellers = {
  title: 'Best Sellers',
  viewAll: { label: 'View all', href: '#catalog' },
  products: [{ name: 'Ejemplo', image: 'images/products/ejemplo.png', href: '#product-lines' }],
};
const defaultOrigin = {
  eyebrow: 'Our Origin',
  title: 'Por defecto',
  text: 'Texto por defecto',
  image: 'images/origin.jpg',
  cta: { label: 'Meet Our Farm', href: '#origin' },
};
const defaultCertifications = {
  title: 'Certificaciones por defecto',
  intro: 'Intro',
  image: 'images/certifications.jpg',
  cta: { label: 'Our Quality Standards', href: '#certifications' },
  certifications: [{ name: 'Flor Ecuador', text: 'Texto' }],
};
const defaultHowToBuy = {
  title: 'How to buy por defecto',
  text: 'Texto',
  image: 'images/how-to-buy.jpg',
  paths: [{ title: 'I Already Import From Ecuador', text: 'Texto' }],
  cta: { label: 'See How It Works', href: '#how-to-buy' },
};
const staticContent = {
  howToBuy: defaultHowToBuy,
  certifications: defaultCertifications,
  origin: defaultOrigin,
  heroSlides: [defaultHero],
  productLines: defaultLines,
  bestSellers: defaultBestSellers,
  valuePropositions: [],
} as unknown as LandingContent;

class StaticRepo extends LandingContentRepository {
  override async get() {
    return staticContent;
  }
}

class FakeHeroes extends HeroContentRepository {
  constructor(private readonly result: ManagedHeroSlide[] | Error) {
    super();
  }
  override async getSlides() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const slide = (title: string, imageUrl: string | null): ManagedHeroSlide => ({
  id: title,
  title,
  text: `Texto ${title}`,
  imageUrl,
  primaryCta: { label: 'Catálogo', href: '/catalog' },
  secondaryCta: { label: 'Cotizar', href: '#closing' },
});

class FakeLines extends ProductLinesContentRepository {
  constructor(private readonly result: ManagedProductLinesSection | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

class FakeProducts extends ProductsContentRepository {
  constructor(private readonly result: ManagedProduct[] | Error) {
    super();
  }
  override async getPublished() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

class FakeOrigin extends OriginContentRepository {
  constructor(private readonly result: ManagedOrigin | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

class FakeCertifications extends CertificationsContentRepository {
  constructor(private readonly result: ManagedCertifications | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

class FakeHowToBuy extends HowToBuyContentRepository {
  constructor(private readonly result: ManagedHowToBuy | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const noManagedLines = new FakeLines(new Error('sin conexión'));
const noManagedProducts = new FakeProducts(new Error('sin conexión'));
const run = (
  heroes: HeroContentRepository,
  lines: ProductLinesContentRepository = noManagedLines,
  products: ProductsContentRepository = noManagedProducts,
  origin: OriginContentRepository = new FakeOrigin(new Error('sin conexión')),
  certifications: CertificationsContentRepository = new FakeCertifications(new Error('sin conexión')),
  howToBuy: HowToBuyContentRepository = new FakeHowToBuy(new Error('sin conexión')),
) =>
  new GetLandingContentUseCase(new StaticRepo(), heroes, lines, products, origin, certifications, howToBuy).execute();

describe('GetLandingContentUseCase', () => {
  it('usa todos los slides del admin, en su orden', async () => {
    const content = await run(
      new FakeHeroes([slide('Uno', 'http://localhost:3000/media/site/home/hero/a.jpg'), slide('Dos', null)]),
    );
    expect(content.heroSlides).toEqual([
      {
        title: 'Uno',
        text: 'Texto Uno',
        image: 'http://localhost:3000/media/site/home/hero/a.jpg',
        primaryCta: { label: 'Catálogo', href: '/catalog' },
        secondaryCta: { label: 'Cotizar', href: '#closing' },
      },
      expect.objectContaining({ title: 'Dos', image: 'images/hero.jpg' }), // sin imagen: la del sitio
    ]);
  });

  it('sin slides activos usa el hero por defecto', async () => {
    expect((await run(new FakeHeroes([]))).heroSlides).toEqual([defaultHero]);
  });

  it('si el backend falla, la landing sigue con el hero por defecto', async () => {
    expect((await run(new FakeHeroes(new Error('sin conexión')))).heroSlides).toEqual([defaultHero]);
  });

  describe('líneas de producto', () => {
    const noSlides = new FakeHeroes([]);

    it('usa título, texto y líneas del admin; sin imagen propia toma la del mismo lugar', async () => {
      const content = await run(
        noSlides,
        new FakeLines({
          title: 'Nuestras líneas',
          text: 'Texto admin',
          lines: [
            { id: '1', name: 'Garden', href: '/catalog/garden', linkLabel: 'Ver', imageUrl: 'http://x/g.jpg' },
            { id: '2', name: 'Spray', href: '/catalog/spray', linkLabel: 'Ver más', imageUrl: null },
          ],
        }),
      );
      expect(content.productLines).toEqual({
        title: 'Nuestras líneas',
        text: 'Texto admin',
        lines: [
          { name: 'Garden', href: '/catalog/garden', linkLabel: 'Ver', image: 'http://x/g.jpg' },
          { name: 'Spray', href: '/catalog/spray', linkLabel: 'Ver más', image: 'images/lines/bouquets.jpg' },
        ],
      });
    });

    it('sin líneas activas conserva las por defecto pero usa el título del admin', async () => {
      const content = await run(noSlides, new FakeLines({ title: 'T', text: 'X', lines: [] }));
      expect(content.productLines).toEqual({ ...defaultLines, title: 'T', text: 'X' });
    });

    it('si el backend falla, se muestran las líneas por defecto', async () => {
      expect((await run(noSlides)).productLines).toEqual(defaultLines);
    });
  });

  describe('best sellers (productos)', () => {
    const noSlides = new FakeHeroes([]);
    const product = (name: string, category: string | null = null): ManagedProduct => ({
      id: name,
      slug: name.toLowerCase(),
      name,
      category,
      imageUrl: `http://x/${name}.png`,
      images: [`http://x/${name}.png`, `http://x/${name}-2.png`],
    });

    it('muestra los productos del admin, en su orden, con su foto principal y enlace a su detalle', async () => {
      const content = await run(
        noSlides,
        noManagedLines,
        new FakeProducts([product('Freedom', 'Fresh-Cut Roses'), product('Brighton')]),
      );
      expect(content.bestSellers).toEqual({
        ...defaultBestSellers,
        products: [
          { name: 'Freedom', image: 'http://x/Freedom.png', href: '/fresh-cut-roses/freedom' },
          { name: 'Brighton', image: 'http://x/Brighton.png', href: '/shop-all/brighton' },
        ],
      });
    });

    it('sin productos activos, o si el backend falla, deja los de ejemplo', async () => {
      expect((await run(noSlides, noManagedLines, new FakeProducts([]))).bestSellers).toEqual(defaultBestSellers);
      expect((await run(noSlides)).bestSellers).toEqual(defaultBestSellers);
    });
  });

  describe('our origin', () => {
    const noSlides = new FakeHeroes([]);
    const managed = (imageUrl: string | null): ManagedOrigin => ({
      eyebrow: 'Nuestro origen',
      title: 'El valle',
      text: 'Texto admin',
      cta: { label: 'Conócenos', href: '/farm' },
      imageUrl,
    });
    const runOrigin = (origin: OriginContentRepository) =>
      run(noSlides, noManagedLines, noManagedProducts, origin);

    it('usa el texto, el botón y la imagen del admin', async () => {
      expect((await runOrigin(new FakeOrigin(managed('http://x/valle.jpg')))).origin).toEqual({
        eyebrow: 'Nuestro origen',
        title: 'El valle',
        text: 'Texto admin',
        cta: { label: 'Conócenos', href: '/farm' },
        image: 'http://x/valle.jpg',
      });
    });

    it('sin imagen propia usa la del sitio', async () => {
      expect((await runOrigin(new FakeOrigin(managed(null)))).origin.image).toBe('images/origin.jpg');
    });

    it('si el backend falla, deja la sección por defecto', async () => {
      expect((await run(noSlides)).origin).toEqual(defaultOrigin);
    });
  });

  describe('certificaciones', () => {
    const noSlides = new FakeHeroes([]);
    const noOrigin = new FakeOrigin(new Error('sin conexión'));
    const managed = (imageUrl: string | null): ManagedCertifications => ({
      title: 'Certificados',
      intro: 'Intro admin',
      cta: { label: 'Calidad', href: '/quality' },
      items: [
        { name: 'BASC', text: 'Uno' },
        { name: 'Rainforest Alliance', text: 'Dos' },
      ],
      imageUrl,
    });
    const runCerts = (certs: CertificationsContentRepository) =>
      run(noSlides, noManagedLines, noManagedProducts, noOrigin, certs);

    it('usa el contenido y la lista del admin, en su orden', async () => {
      expect((await runCerts(new FakeCertifications(managed('http://x/fondo.jpg')))).certifications).toEqual({
        title: 'Certificados',
        intro: 'Intro admin',
        cta: { label: 'Calidad', href: '/quality' },
        certifications: [
          { name: 'BASC', text: 'Uno' },
          { name: 'Rainforest Alliance', text: 'Dos' },
        ],
        image: 'http://x/fondo.jpg',
      });
    });

    it('sin imagen propia usa la del sitio', async () => {
      const content = await runCerts(new FakeCertifications(managed(null)));
      expect(content.certifications.image).toBe('images/certifications.jpg');
    });

    it('si el backend falla, deja la sección por defecto', async () => {
      expect((await run(noSlides)).certifications).toEqual(defaultCertifications);
    });
  });

  describe('how to buy', () => {
    const noSlides = new FakeHeroes([]);
    const offline = new Error('sin conexión');
    const managed = (imageUrl: string | null): ManagedHowToBuy => ({
      title: 'Tres caminos',
      text: 'Texto admin',
      cta: { label: 'Hablar con ventas', href: '/contact' },
      items: [
        { title: 'Ya importo', text: 'Uno' },
        { title: 'Soy nuevo', text: 'Dos' },
        { title: 'Distribuidor', text: 'Tres' },
      ],
      imageUrl,
    });
    const runHowToBuy = (howToBuy: HowToBuyContentRepository) =>
      run(noSlides, noManagedLines, noManagedProducts, new FakeOrigin(offline), new FakeCertifications(offline), howToBuy);

    it('usa el contenido y los caminos del admin, en su orden', async () => {
      expect((await runHowToBuy(new FakeHowToBuy(managed('http://x/compra.jpg')))).howToBuy).toEqual({
        title: 'Tres caminos',
        text: 'Texto admin',
        cta: { label: 'Hablar con ventas', href: '/contact' },
        paths: [
          { title: 'Ya importo', text: 'Uno' },
          { title: 'Soy nuevo', text: 'Dos' },
          { title: 'Distribuidor', text: 'Tres' },
        ],
        image: 'http://x/compra.jpg',
      });
    });

    it('sin imagen propia usa la del sitio; si el backend falla, deja la sección por defecto', async () => {
      expect((await runHowToBuy(new FakeHowToBuy(managed(null)))).howToBuy.image).toBe('images/how-to-buy.jpg');
      expect((await run(noSlides)).howToBuy).toEqual(defaultHowToBuy);
    });
  });
});
