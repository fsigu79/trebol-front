import { HowToBuyPageContent } from '../models/how-to-buy-page';

/** De dónde sale el contenido de "How to Buy" (hoy estático; mañana, el admin). */
export abstract class HowToBuyPageRepository {
  abstract get(): Promise<HowToBuyPageContent>;
}
