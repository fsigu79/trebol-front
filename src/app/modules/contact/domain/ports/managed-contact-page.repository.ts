import { ManagedContactPage } from '../models/contact-page';

/** Lo editado en el admin para "Contact Us" (banner, equipo con fotos y horario). */
export abstract class ManagedContactPageRepository {
  abstract get(): Promise<ManagedContactPage>;
}
