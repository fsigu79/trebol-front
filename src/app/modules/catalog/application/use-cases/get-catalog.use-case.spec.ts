import { describe, expect, it } from 'vitest';
import { CatalogProduct } from '../../domain/models/catalog';
import { PublishedCategory } from '../../domain/models/products-menu';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';
import { CategoriesRepository } from '../../domain/ports/categories.repository';
import { GetCatalogUseCase } from './get-catalog.use-case';

const rose: CatalogProduct = {
  id: '1',
  slug: 'cupid-love',
  name: 'Cupid Love',
  imageUrl: 'cupid.png',
  isBestSeller: true,
  category: null,
  colors: [],
  stemLengths: [],
};

const products = (result: CatalogProduct[] | Error) =>
  new (class extends CatalogProductsRepository {
    override async getAll() {
      if (result instanceof Error) throw result;
      return result;
    }
    override async getBySlug() {
      return null;
    }
  })();

const categories = (result: PublishedCategory[] | Error) =>
  new (class extends CategoriesRepository {
    override async getPublished() {
      if (result instanceof Error) throw result;
      return result;
    }
  })();

describe('GetCatalogUseCase', () => {
  it('trae productos y categorías', async () => {
    const data = await new GetCatalogUseCase(products([rose]), categories([{ id: 'k', name: 'Bouquets' }])).execute();
    expect(data).toEqual({ products: [rose], categories: [{ id: 'k', name: 'Bouquets' }] });
  });

  it('sin categorías la página sigue funcionando', async () => {
    const data = await new GetCatalogUseCase(products([rose]), categories(new Error('down'))).execute();
    expect(data).toEqual({ products: [rose], categories: [] });
  });

  it('si fallan los productos, falla', async () => {
    await expect(new GetCatalogUseCase(products(new Error('down')), categories([])).execute()).rejects.toThrow('down');
  });
});
