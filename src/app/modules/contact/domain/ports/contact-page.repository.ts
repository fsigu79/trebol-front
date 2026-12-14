import { ContactPageContent } from '../models/contact-page';

/** De dónde sale el contenido de "Contact Us" (hoy estático; mañana, el admin). */
export abstract class ContactPageRepository {
  abstract get(): Promise<ContactPageContent>;
}
