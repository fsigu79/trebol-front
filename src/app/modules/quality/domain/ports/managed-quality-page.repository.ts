import { ManagedQualityPage } from '../models/quality-page';

/** Lo editado en el admin para "Our Quality Standards" (textos e imágenes). */
export abstract class ManagedQualityPageRepository {
  abstract get(): Promise<ManagedQualityPage>;
}
