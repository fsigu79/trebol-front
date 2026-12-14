import { Injectable } from '@angular/core';
import { FarmPageContent } from '../../domain/models/farm-page';
import { FarmPageRepository } from '../../domain/ports/farm-page.repository';

const IMG = 'images/farm';
/** Canal de YouTube: reemplazar por el real (mientras, los videos llevan al buscador de YouTube). */
const CHANNEL = 'https://www.youtube.com/results?search_query=Trebol+Roses+Ecuador';

/** Contenido del diseño. Para editarlo desde el admin, otro adaptador del mismo puerto (farm.providers.ts). */
@Injectable()
export class StaticFarmPageRepository extends FarmPageRepository {
  override async get(): Promise<FarmPageContent> {
    return {
      banner: {
        title: 'Our Farm',
        subtitle: 'Ecuadorian roses, flowers and greenery, grown on our own land since 1997.',
        image: 'images/page-banner.jpg',
      },
      stats: [
        { value: '1997', label: 'Founded in February' },
        { value: '12 ha', label: 'Of production' },
        { value: '3.000 m', label: 'Above sea level' },
        { value: '40 km', label: 'North of Cuenca, Ecuador' },
      ],
      story: {
        title: 'A Family Farm in the Andes',
        text: 'Trébol Roses is a family farm, founded in February 1997 on Andean land the family has held for generations. From the start, we specialized in growing roses for the wholesale trade, and over time we added tinted roses, bouquets, and a selection of flowers and greenery. Today, our 12 hectares of production supply importers, distributors and wholesalers across the Americas, Europe and Asia, with a team that knows every stage of the process, from the field to the box.',
        images: { main: `${IMG}/fields.jpg`, detail: `${IMG}/harvest.jpg` },
        growing: {
          title: 'Where Our Flowers Grow',
          intro: 'At 3,000 meters above sea level, our valley offers conditions that support quality flowers and year-round production:',
          points: [
            { label: 'High Altitude', text: '3,000 meters (about 9,800 ft), which helps produce large heads, long stems and vibrant colors.' },
            { label: 'Equatorial Light', text: 'Twelve hours of natural light every day, throughout the year.' },
            { label: 'Fertile Soil', text: "The valley's soil supports healthy, consistent plant growth." },
            { label: 'Sheltered From Wind', text: "The valley's natural protection from wind helps protect stems and petals." },
            { label: 'Andean Spring Water', text: 'Our crops are irrigated with water from Andean springs.' },
          ],
        },
      },
      pillars: [
        {
          title: 'Responsible Practices',
          text: 'Our farm is Flor Ecuador certified, a socio-environmental certification verified by third parties that covers how we grow and how we care for our team.',
          link: { before: 'Learn more on our', link: { label: 'Quality page', path: '/quality' }, after: '.' },
        },
        {
          title: 'Our Mission',
          text: 'Grow and supply Ecuadorian roses, flowers and greenery with consistent quality, giving importers, distributors and wholesalers a clear and reliable source for their business.',
        },
        {
          title: 'Our Purpose',
          text: 'Build lasting relationships with our customers and our team, grounded in transparency, consistency and the knowledge that comes from growing every product ourselves.',
        },
      ],
      difference: {
        title: 'What makes us different',
        intro: 'Working with Trébol Roses means working directly with the farm that grows your flowers. Here is what that means for your business:',
        image: `${IMG}/worker.jpg`,
        items: [
          {
            title: 'Everything Grown on One Farm',
            text: 'Every rose, flower and greenery we offer is grown on our own land, so your entire order follows the same quality criteria, from the field to the box. One supplier, one standard.',
          },
          {
            title: 'Year-Round Programs',
            text: 'Our location on the equator gives us steady production all year, so we can plan standing orders and seasonal programs with you, including peak dates like Valentine’s Day and Mother’s Day.',
          },
          {
            title: 'Support for Every Importer',
            text: 'Whether you already import from Ecuador or are just starting, our sales team guides you through quotes, documents and logistics, and connects you with trusted freight forwarders.',
          },
        ],
      },
      videos: {
        title: 'See Our Farm',
        text: 'A closer look at how our flowers are grown and packed.',
        channel: { label: 'Visit Our YouTube Channel', url: CHANNEL },
        items: [
          { title: 'Inside our greenhouses', thumbnail: `${IMG}/video-1.jpg`, url: CHANNEL },
          { title: 'Harvesting our roses', thumbnail: `${IMG}/video-2.jpg`, url: CHANNEL },
          { title: 'Our valley in the Andes', thumbnail: `${IMG}/video-3.jpg`, url: CHANNEL },
        ],
      },
      closing: {
        title: 'Start Working With Our Farm',
        text: 'Share the products you need, and our sales team will get back to you within one business day.',
        primary: { label: 'Request a Quote', path: '/shop-all' },
        secondary: { label: 'Contact Sales', path: '/contact' },
      },
    };
  }
}
