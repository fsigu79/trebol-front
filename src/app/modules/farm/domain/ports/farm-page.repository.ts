import { FarmPageContent } from '../models/farm-page';

/** De dónde sale el contenido de "Our Farm" (hoy estático; mañana, el admin). */
export abstract class FarmPageRepository {
  abstract get(): Promise<FarmPageContent>;
}
