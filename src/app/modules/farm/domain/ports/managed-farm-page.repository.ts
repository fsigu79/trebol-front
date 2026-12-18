import { ManagedFarmPage } from '../models/farm-page';

/** Lo editado en el admin para "Our Farm" (textos, imágenes y videos). */
export abstract class ManagedFarmPageRepository {
  abstract get(): Promise<ManagedFarmPage>;
}
