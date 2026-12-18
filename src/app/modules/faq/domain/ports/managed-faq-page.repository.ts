import { ManagedFaqPage } from '../models/faq-page';

/** Lo editado en el admin para las preguntas frecuentes (banner, secciones y cierre). */
export abstract class ManagedFaqPageRepository {
  abstract get(): Promise<ManagedFaqPage>;
}
