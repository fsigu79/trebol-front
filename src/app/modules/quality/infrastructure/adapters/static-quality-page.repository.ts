import { QualityPageContent } from '../../domain/models/quality-page';
import { QualityPageRepository } from '../../domain/ports/quality-page.repository';

/** Textos del diseño de Figma ("Quality"). */
const CONTENT: QualityPageContent = {
  banner: {
    title: 'Our Quality Standards',
    subtitle: 'How we grade, monitor and protect the quality of every stem.',
    image: 'images/page-banner.jpg',
  },
  grading: {
    title: 'How We Grade Every Rose',
    intro:
      "We don't measure a rose's bud in isolation. Each stem is graded by the balance between its length, its thickness and the size of its bud, so every rose looks proportionate and holds its head upright.",
    table: {
      headers: ['Parameter', 'Trébol Roses Standard'],
      rows: [
        { parameter: 'Bud height, 40–50 cm stems (16–20 in)', standard: '4.3–4.5 cm (1.7–1.8 in)' },
        { parameter: 'Bud height, 60–70 cm stems (24–28 in)', standard: '5.0–5.7 cm (2.0–2.2 in)' },
        { parameter: 'Bud diameter at packing', standard: '4.5–6.0 cm (1.8–2.4 in), depending on the variety' },
        { parameter: 'Stem thickness', standard: '8–12 mm (0.3–0.5 in)' },
      ],
    },
    note: 'Bud height is measured from the base of the calyx to the tip of the closed petals. When a bud is large but its stem is too thin, the rose bends at the neck and is not exported.',
  },
  dailyControl: {
    items: [
      {
        title: 'Checked Every Day',
        text: 'Our quality supervision team reviews classification every day, opening bunches at random to verify that each one meets these specifications.',
      },
      {
        title: 'Early Disease Detection',
        text: 'We monitor our greenhouses with Scarab Precision, a scouting system that maps pests and diseases across the farm. It helps us detect possible problems early and act before they affect the crop.',
      },
    ],
    image: { url: 'images/quality/inspection.jpg', alt: 'A member of our quality team inspecting a red rose in the field' },
  },
  path: {
    title: 'From Field to Quito',
    text: 'Every shipment follows the same path, designed to protect freshness:',
    steps: [
      { icon: 'scissors', title: 'Harvest', text: 'Flowers are cut in the field and taken to post-harvest.' },
      { icon: 'drop', title: 'Hydration', text: 'Stems are hydrated to preserve freshness and vase life.' },
      { icon: 'cube', title: 'Packing', text: "Flowers are packed in boxes according to each order's specifications." },
      {
        icon: 'thermometer-cold',
        title: 'Cold Transport',
        text: 'Refrigerated trucks take the boxes to Quito, where we hand them over to your freight forwarder.',
      },
    ],
  },
  coldChain: {
    title: 'Protecting the Cold Chain',
    text: 'Keeping flowers cold from the farm to the freight forwarder is essential for vase life. To protect it, we:',
    measures: [
      'Record the temperature of the refrigerated truck that carries your flowers.',
      "Monitor the truck's entire route to Quito.",
      'Record the temperature on delivery to the freight forwarder.',
      "Place a data logger at random in one of each customer's boxes to track temperature to its final destination.",
    ],
  },
  traceability: {
    title: 'Every Bunch Is Traceable',
    intro: 'Each bunch we export carries a barcode that records its history:',
    points: ['Cutting date', 'Greenhouse of origin', 'The team members who graded and bunched it', 'Packing date'],
    outro: 'If a question comes up about a shipment, we can trace it back to its source.',
    image: { url: 'images/quality/traceability.jpg', alt: 'Roses being bunched and wrapped in our post-harvest area' },
  },
  certifications: {
    title: 'Certified Practices',
    items: [
      {
        name: 'Flor Ecuador',
        text: 'A socio-environmental certification audited by third parties. It verifies our agricultural practices, our responsible use of resources and the working conditions of our team, including labor rights, health and safety.',
        logo: 'images/badges/flor-ecuador.png',
        logoWidth: 200,
      },
      {
        name: 'BASC',
        text: 'The Business Alliance for Secure Commerce certifies the security controls in our production, packing and loading processes, which help prevent cargo from being contaminated with illicit substances. For importers, it supports supply chain security programs such as U.S. CTPAT.',
        logo: 'images/badges/basc.png',
        logoWidth: 233,
      },
    ],
    affiliation: { before: 'We are also affiliated with', name: 'Expoflores', after: ", the association of Ecuador's flower growers and exporters." },
  },
  closing: {
    title: 'Questions About Our Standards?',
    text: 'Our sales team can share more details about how we grade and ship your flowers.',
    primary: { label: 'Request a Quote', path: '/shop-all' },
    secondary: { label: 'Contact Sales', path: '/contact' },
  },
};

export class StaticQualityPageRepository extends QualityPageRepository {
  get(): Promise<QualityPageContent> {
    return Promise.resolve(CONTENT);
  }
}
