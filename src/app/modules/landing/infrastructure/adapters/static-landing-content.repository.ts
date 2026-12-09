import { Injectable } from '@angular/core';
import { LandingContent } from '../../domain/models/landing-content';
import { LandingContentRepository } from '../../domain/ports/landing-content.repository';

const IMG = 'images';

/**
 * Contenido de la home tal como está en el diseño (Figma).
 * Para traerlo de un backend/CMS, crea otro adaptador y cámbialo en landing.providers.ts.
 */
@Injectable()
export class StaticLandingContentRepository extends LandingContentRepository {
  override async get(): Promise<LandingContent> {
    return {
      // Hero por defecto: se muestra si el backend no responde o no hay slides activos.
      heroSlides: [
        {
          title: 'An Ecuadorian Rose Farm Since 1997',
          text: 'Roses, flowers and greenery grown near Cuenca and selected for quality, freshness and consistency.',
          image: `${IMG}/hero.jpg`,
          primaryCta: { label: 'Explore Products', href: '#product-lines' },
          secondaryCta: { label: 'Request a quote', href: '#closing' },
        },
      ],

      valuePropositions: [
        {
          icon: 'flower-tulip',
          title: 'One Farm, One Standard',
          text: 'Every product grown under the same quality criteria.',
        },
        {
          icon: 'globe-hemisphere-west',
          title: 'Export Know-How',
          text: 'Supplying importers in the Americas, Europe and Asia.',
        },
        {
          icon: 'user',
          title: 'Guidance at Every Step',
          text: 'From first quote to shipment, including for new importers.',
        },
        {
          icon: 'seal-check',
          title: 'Responsible Practices',
          text: 'Flor Ecuador certified social and environmental standards.',
        },
      ],

      productLines: {
        title: 'Explore Our Product Lines',
        text: 'Roses, bouquets, flowers and greenery to complete every box. Review each line and add what you need to your quote list.',
        lines: [
          { name: 'Fresh-Cut Roses', image: `${IMG}/lines/fresh-cut-roses.jpg`, href: '#product-lines', linkLabel: 'View products' },
          { name: 'Tinted Roses', image: `${IMG}/lines/tinted-roses.jpg`, href: '#product-lines', linkLabel: 'View products' },
          { name: 'Bouquets', image: `${IMG}/lines/bouquets.jpg`, href: '#product-lines', linkLabel: 'View products' },
          { name: 'Flowers & Greenery', image: `${IMG}/lines/flowers-greenery.jpg`, href: '#product-lines', linkLabel: 'View products' },
        ],
      },

      bestSellers: {
        title: 'Best Sellers',
        viewAll: { label: 'View all', href: '#product-lines' },
        products: [
          { name: 'Freedom Rose', image: `${IMG}/products/freedom.png`, href: '#product-lines' },
          { name: 'Brighton Rose', image: `${IMG}/products/brighton.png`, href: '#product-lines' },
          { name: 'Country Blues', image: `${IMG}/products/country-blues.png`, href: '#product-lines' },
          { name: 'High & Magic Rose', image: `${IMG}/products/high-magic.png`, href: '#product-lines' },
        ],
      },

      origin: {
        eyebrow: 'Our Origin',
        title: 'The Valley Behind Every Stem',
        text: 'Our farm sits at 3,000 meters in a valley 40 km north of Cuenca, where fertile soil, no wind, twelve hours of daylight and Andean spring water support year-round production.',
        image: `${IMG}/origin.jpg`,
        cta: { label: 'Meet Our Farm', href: '#origin' },
      },

      certifications: {
        title: 'Certified From Field to Shipment',
        intro:
          "Independent audits verify how we grow, how we care for our team and how we prepare every export. We are also members of Expoflores, Ecuador's association of flower growers and exporters.",
        image: `${IMG}/certifications.jpg`,
        cta: { label: 'Our Quality Standards', href: '#certifications' },
        certifications: [
          {
            name: 'Flor Ecuador',
            text: 'Verified by third parties, it covers good agricultural practices, responsible resource use, labor rights, and health and safety, giving you a documented basis for responsible sourcing.',
          },
          {
            name: 'BASC Certified',
            text: 'Controls across production, packing and loading help keep shipments free from illicit contamination. For importers, a BASC-certified supplier supports security reviews such as U.S. CTPAT.',
          },
        ],
      },

      howToBuy: {
        title: 'Two Paths to Your First Order',
        text: 'Whether you already import from Ecuador or are new to importing, our sales team will guide you through the next steps.',
        image: `${IMG}/how-to-buy.jpg`,
        paths: [
          {
            title: 'I Already Import From Ecuador',
            text: 'Share your details and our sales team will get in touch.',
          },
          {
            title: "I'm New to Importing",
            text: "Register as an importer in your country. We'll connect you with freight forwarders who can guide you on documents and transport.",
          },
        ],
        cta: { label: 'See How It Works', href: '#how-to-buy' },
      },

      closing: {
        title: 'Ready to Work With Our Farm?',
        text: 'Tell us what you need and our sales team will prepare a quote for your business.',
        faq: { label: 'FAQ', href: '#faq' },
        primaryCta: { label: 'Request a Quote', href: 'mailto:ventas@trebolroses.com?subject=Quote%20request' },
        secondaryCta: { label: 'Contact Sales', href: 'mailto:ventas@trebolroses.com' },
      },
    };
  }
}
