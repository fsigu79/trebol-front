import { PublishedMenu } from '../models/products-menu';

/** Puerto: categorías activas y secciones del menú (backend GET /categories/published). */
export abstract class CategoriesRepository {
  abstract getPublished(): Promise<PublishedMenu>;
}
