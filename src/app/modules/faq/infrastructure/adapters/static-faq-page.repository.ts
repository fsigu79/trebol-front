import { FaqPageContent } from '../../domain/models/faq-page';
import { FaqPageRepository } from '../../domain/ports/faq-page.repository';

/** Textos del diseño de Figma ("FAQs"). */
const CONTENT: FaqPageContent = {
  banner: {
    title: 'Frequently Asked Questions',
    subtitle: 'Answers about our farm, products, orders, payment and shipping.',
    image: 'images/page-banner.jpg',
  },
  sections: [
    {
      title: 'Our Farm and Products',
      items: [
        {
          question: 'Where is the Trébol Roses farm located?',
          answer:
            "Trébol Roses' farm is located in a valley 40 km north of Cuenca, in southern Ecuador, at 3,000 meters (about 9,800 ft) above sea level. The valley offers fertile soil, no wind, twelve hours of natural light and Andean spring water throughout the year. These conditions help produce roses with large heads, long stems and vibrant colors, with year-round production.",
        },
        {
          question: 'What does Trébol Roses grow?',
          answer:
            'Trébol Roses grows fresh-cut roses, tinted roses, bouquets, and a selection of flowers and greenery, all on its own farm in Ecuador. Because every product is grown in one place, the same quality criteria apply to your entire order. You can browse each line in our Products section or download our catalogs.',
        },
        {
          question: 'What stem lengths and box types do you offer?',
          answer:
            'Our fresh-cut roses are available in stem lengths from 40 to 70 cm, depending on the variety. We pack in quarter boxes (QB) and half boxes (HB). Stems per bunch and bunches per box vary by product and are listed on each product page.',
        },
        {
          question: 'How long do your roses last in the vase?',
          answer:
            'With proper care, our roses can last up to 15 days in the vase. Vase life also depends on how flowers are handled after they leave the farm, so keeping the cold chain and hydrating stems on arrival helps them last longer.',
        },
        {
          question: 'What certifications does Trébol Roses have?',
          answer:
            "Trébol Roses is Flor Ecuador and BASC certified. Flor Ecuador is a socio-environmental certification verified by third parties, covering good agricultural practices, responsible resource use, labor rights, and health and safety. BASC certifies secure export processes, which supports importers' supply chain security reviews such as U.S. CTPAT. We are also affiliated with Expoflores, Ecuador's association of flower growers and exporters.",
        },
        {
          question: 'Which countries does Trébol Roses export to?',
          answer:
            'Trébol Roses exports to importers, distributors and wholesalers across the Americas, Europe and Asia. Australia is the one market we do not currently serve. Our sales team can confirm the details for your country.',
        },
      ],
    },
    {
      title: 'Quotes and Orders',
      items: [
        {
          question: 'How do I request a quote?',
          answer:
            'Add the products you need to your quote list and submit the form, or contact our sales team by email or WhatsApp. We aim to respond within one business day. Prices are not listed on our website, as our sales team prepares each quote for the products you select.',
        },
        {
          question: 'How do I become a Trébol Roses customer?',
          answer:
            'Share your details through our contact form, or reach our sales team by email or WhatsApp. We will send you our application form and, once we review it, set up your account, including credit terms if applicable. If you are new to importing, our How to Buy page explains each step.',
        },
        {
          question: 'Is there a minimum order?',
          answer:
            'Trébol Roses has no minimum order at the farm. However, freight forwarders usually require at least 100 kg of cargo to offer a competitive freight rate, so it is worth considering when planning your order.',
        },
        {
          question: 'Do I need to be a registered importer?',
          answer:
            'Yes. You need to be registered as an importer in your country before placing an order. If you are new to importing, our sales team can share the contacts of freight forwarders who will explain the documents and steps your market requires.',
        },
        {
          question: 'Do you offer standing orders?',
          answer:
            "Yes. Trébol Roses offers year-round standing orders, giving you a consistent supply of the same products on a regular schedule. Standing orders usually start after Valentine's Day and run through the rest of the year.",
        },
        {
          question: "When should I book flowers for Valentine's Day and Mother's Day?",
          answer:
            "Prebooks for Valentine's Day open in October of the previous year, and prebooks for Mother's Day open after February 14. Booking early helps secure the varieties and volumes you need for these high-demand dates.",
        },
      ],
    },
    {
      title: 'Payment',
      items: [
        { question: 'What payment methods do you accept?', answer: 'Trébol Roses accepts payment by ACH and wire transfer.' },
        {
          question: 'Do you offer credit terms?',
          answer: 'Yes. Credit terms are available and are approved after we review your customer application form.',
        },
      ],
    },
    {
      title: 'Shipping and Logistics',
      items: [
        {
          question: 'How are your flowers shipped?',
          answer:
            'After harvest, our flowers are hydrated, packed in boxes and transported in refrigerated trucks from our farm to Quito. There, we deliver them to the freight forwarder of your choice, who handles transportation to your destination by air or sea.',
        },
        {
          question: 'What Incoterms do you offer?',
          answer:
            'Trébol Roses works FOB Quito. We deliver your cargo to your freight forwarder in Quito, and from that point the forwarder handles transportation to your destination.',
        },
        {
          question: 'Do you arrange transportation?',
          answer:
            "No. Transportation is arranged directly between you and your freight forwarder. If you don't have one yet, our sales team can share the contacts of freight forwarders we work with.",
        },
        {
          question: 'Can I ship by air or by sea?',
          answer:
            'Yes, both options are available. In both cases, we deliver your cargo to your freight forwarder in Quito; sea freight is usually consolidated in Quito and then moved to the port of Guayaquil. Your freight forwarder can compare rates for your destination and help you choose the best option.',
        },
        {
          question: 'What documents do I need to import flowers from Ecuador?',
          answer:
            'Import requirements vary by country. Your freight forwarder can explain in detail the documents your market requires for flowers from Ecuador.',
        },
      ],
    },
  ],
  closing: {
    title: 'Still have questions?',
    text: 'Our sales team is here to help.',
    cta: { label: 'Contact Sales', path: '/contact' },
  },
};

export class StaticFaqPageRepository extends FaqPageRepository {
  get(): Promise<FaqPageContent> {
    return Promise.resolve(CONTENT);
  }
}
