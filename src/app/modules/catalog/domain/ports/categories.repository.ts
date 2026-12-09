import { PublishedCategory } from '../models/products-menu';

/** Puerto: categorías activas (backend GET /categories/published). */
export abstract class CategoriesRepository {
  abstract getPublished(): Promise<PublishedCategory[]>;
}
