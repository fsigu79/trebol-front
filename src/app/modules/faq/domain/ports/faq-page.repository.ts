import { FaqPageContent } from '../models/faq-page';

/** De dónde sale el contenido de las preguntas frecuentes (hoy estático; mañana, el admin). */
export abstract class FaqPageRepository {
  abstract get(): Promise<FaqPageContent>;
}
