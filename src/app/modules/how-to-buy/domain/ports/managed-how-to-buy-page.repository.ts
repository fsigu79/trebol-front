import { ManagedHowToBuyPage } from '../models/how-to-buy-page';

/** Lo editado en el admin para "How to Buy" (textos, pasos y banner). */
export abstract class ManagedHowToBuyPageRepository {
  abstract get(): Promise<ManagedHowToBuyPage>;
}
