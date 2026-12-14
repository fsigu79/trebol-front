import { QualityPageContent } from '../models/quality-page';

/** De dónde sale el contenido de "Our Quality Standards" (hoy estático; mañana, el admin). */
export abstract class QualityPageRepository {
  abstract get(): Promise<QualityPageContent>;
}
