import { describe, expect, it } from 'vitest';
import { PublishedCategory } from '../../domain/models/products-menu';
import { CategoriesRepository } from '../../domain/ports/categories.repository';
import { GetProductsMenuUseCase } from './get-products-menu.use-case';

class FakeCategories extends CategoriesRepository {
  constructor(private readonly result: PublishedCategory[] | Error) {
    super();
  }
  override async getPublished(): Promise<PublishedCategory[]> {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

describe('GetProductsMenuUseCase', () => {
  it('pone "All Products" primero y una entrada por categoría, en el orden del backend', async () => {
    const menu = await new GetProductsMenuUseCase(
      new FakeCategories([
        { id: '1', name: 'Fresh-Cut Roses' },
        { id: '2', name: 'Flowers & Greenery' },
      ]),
    ).execute();
    expect(menu).toEqual([
      { label: 'All Products', category: null },
      { label: 'Fresh-Cut Roses', category: 'fresh-cut-roses' },
      { label: 'Flowers & Greenery', category: 'flowers-and-greenery' },
    ]);
  });

  it('ignora nombres vacíos o repetidos', async () => {
    const menu = await new GetProductsMenuUseCase(
      new FakeCategories([
        { id: '1', name: 'Bouquets' },
        { id: '2', name: '  ' },
        { id: '3', name: 'bouquets' },
      ]),
    ).execute();
    expect(menu.map((l) => l.label)).toEqual(['All Products', 'Bouquets']);
  });

  it('si el backend falla, deja solo "All Products"', async () => {
    const menu = await new GetProductsMenuUseCase(new FakeCategories(new Error('offline'))).execute();
    expect(menu).toEqual([{ label: 'All Products', category: null }]);
  });
});
