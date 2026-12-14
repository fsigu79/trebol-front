import { HowToBuyPageContent } from '../../domain/models/how-to-buy-page';
import { HowToBuyPageRepository } from '../../domain/ports/how-to-buy-page.repository';

/** Textos del diseño de Figma ("How to buy"). */
const CONTENT: HowToBuyPageContent = {
  banner: {
    title: 'How to Buy',
    subtitle: 'Do you already import flowers from Ecuador? Choose your path below.',
    image: 'images/page-banner.jpg',
  },
  paths: [
    {
      key: 'existing',
      title: 'I Already Import From Ecuador',
      steps: [
        { icon: 'list-dashes', title: 'Share your details', text: 'Complete our short contact form or send a quote request.' },
        {
          icon: 'user-check',
          title: 'Our sales team gets in touch',
          text: 'We aim to respond within one business day and will send you our application form to set up your account.',
        },
        { icon: 'file', title: 'Receive your quote', text: "Once your application is complete, we'll prepare your quote." },
      ],
    },
    {
      key: 'new',
      title: "I'm New to Importing",
      steps: [
        { icon: 'map-trifold', title: 'Register as an importer in your country', text: 'This is the first requirement to bring flowers into your market.' },
        {
          icon: 'list-dashes',
          title: 'Share your details',
          text: "Complete our short contact form and we'll send you the contacts of freight forwarders we work with.",
        },
        { icon: 'user-list', title: 'Talk to the freight forwarder', text: 'They will explain the documents you need and help you with transportation.' },
        { icon: 'list-checks', title: 'Complete our application form.', text: 'Our sales team will send it to you to set up your account.' },
      ],
    },
  ],
  freight: {
    title: 'Air or Sea Freight',
    text: 'We work FOB Quito: for both air and sea freight, we deliver your cargo to the freight forwarder of your choice in Quito. Transportation is arranged directly between you and the freight forwarder, who can share their rates and help you choose the best option.',
    faq: { before: 'Have more questions? Read our', link: { label: 'FAQ', path: '/faq' } },
  },
  closing: {
    title: 'Ready to Start?',
    text: 'Our sales team is here to answer your questions.',
    primary: { label: 'Request a Quote', path: '/shop-all' },
    secondary: { label: 'Contact Sales', path: '/contact' },
  },
};

export class StaticHowToBuyPageRepository extends HowToBuyPageRepository {
  get(): Promise<HowToBuyPageContent> {
    return Promise.resolve(CONTENT);
  }
}
