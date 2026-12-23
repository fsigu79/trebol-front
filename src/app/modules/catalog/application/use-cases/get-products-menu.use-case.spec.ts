import { describe, expect, it } from 'vitest';
import { PublishedMenu } from '../../domain/models/products-menu';
import { CategoriesRepository } from '../../domain/ports/categories.repository';
import { GetProductsMenuUseCase } from './get-products-menu.use-case';

class FakeCategories extends CategoriesRepository {
  constructor(private readonly result: PublishedMenu | Error) {
    super();
  }
  override async getPublished(): Promise<PublishedMenu> {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const menu = (sections: PublishedMenu['sections']): PublishedMenu => ({ categories: [], sections });

describe('GetProductsMenuUseCase', () => {
  it('una columna por sección, en el orden del backend, con sus categorías y slugs', async () => {
    const result = await new GetProductsMenuUseCase(
      new FakeCategories(
        menu([
          { id: 'r', name: 'Roses', categories: [{ id: '1', name: 'Fresh-Cut Roses' }, { id: '2', name: 'Garden Roses' }] },
          { id: 't', name: 'Tinted Roses', categories: [{ id: '3', name: 'Splash & Glitter' }] },
        ]),
      ),
    ).execute();
    expect(result).toEqual([
      {
        label: 'Roses',
        section: 'roses',
        links: [
          { label: 'Fresh-Cut Roses', category: 'fresh-cut-roses' },
          { label: 'Garden Roses', category: 'garden-roses' },
        ],
      },
      { label: 'Tinted Roses', section: 'tinted-roses', links: [{ label: 'Splash & Glitter', category: 'splash-and-glitter' }] },
    ]);
  });

  it('ignora nombres vacíos o repetidos y secciones que quedan sin enlaces', async () => {
    const result = await new GetProductsMenuUseCase(
      new FakeCategories(
        menu([
          { id: 'b', name: 'Bouquets', categories: [{ id: '1', name: 'Dozen' }, { id: '2', name: '  ' }, { id: '3', name: 'dozen' }] },
          { id: 'e', name: 'Empty', categories: [{ id: '4', name: ' ' }] },
        ]),
      ),
    ).execute();
    expect(result.map((s) => [s.label, s.links.map((l) => l.label)])).toEqual([['Bouquets', ['Dozen']]]);
  });

  it('si el backend falla, el menú queda vacío', async () => {
    expect(await new GetProductsMenuUseCase(new FakeCategories(new Error('offline'))).execute()).toEqual([]);
  });
});
