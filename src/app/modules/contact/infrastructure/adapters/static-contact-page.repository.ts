import { Injectable } from '@angular/core';
import { ContactPageContent } from '../../domain/models/contact-page';
import { ContactPageRepository } from '../../domain/ports/contact-page.repository';

const IMG = 'images/contact';

/** Contenido del diseño. Para editarlo desde el admin, otro adaptador del mismo puerto (y cambiarlo en contact-page.providers.ts). */
@Injectable()
export class StaticContactPageRepository extends ContactPageRepository {
  override async get(): Promise<ContactPageContent> {
    return {
      banner: {
        title: 'Contact Us',
        subtitle: 'Talk to our sales team about quotes, products and how to start importing.',
        image: 'images/page-banner.jpg',
      },
      form: {
        title: 'Send us a Message',
        subtitle: 'Share your details and our sales team will get back to you. We aim to respond within one business day.',
      },
      success: { title: 'Thank you for reaching out', text: 'We aim to respond within one business day.' },
      team: {
        title: 'Our Sales Team',
        subtitle: 'Prefer to talk directly? Reach our team by WhatsApp or email.',
        people: [
          {
            name: 'Juana Cabrera',
            role: 'Head of Sales',
            whatsapp: '+593 99 869 8662',
            email: 'ventas@trebolroses.com',
            photo: `${IMG}/juana-cabrera.jpg`,
          },
          {
            name: 'Thais Espinosa',
            role: 'Sales Assistant',
            whatsapp: '+593 98 382 8738',
            email: 'ventas@trebolroses.com',
            photo: `${IMG}/thais-espinosa.jpg`,
          },
        ],
      },
      hours: { label: 'Sales Team Hours:', text: 'Monday to Saturday, 7:30 AM – 4:30 PM Ecuador Time (UTC−5)' },
      location: {
        title: 'Our Farm',
        farm: {
          title: 'Farm',
          text: 'In a valley 40 km north of Cuenca, Ecuador. Visits are available by appointment. Contact our sales team to schedule yours.',
        },
        office: { title: 'Office', text: 'Garcilaso de la Vega y Av. Primero de Mayo, Cuenca, Ecuador' },
        mapQuery: 'Plantaciones Trebol Roses, Ecuador',
      },
      closing: { title: 'New to importing?', faqText: 'Have questions? Read our', faqLabel: 'FAQ', ctaLabel: 'How to Buy' },
    };
  }
}
