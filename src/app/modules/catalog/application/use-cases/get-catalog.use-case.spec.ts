import { describe, expect, it } from 'vitest';
import { CatalogProduct } from '../../domain/models/catalog';
import { PublishedMenu } from '../../domain/models/products-menu';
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

const categories = (result: PublishedMenu | Error) =>
  new (class extends CategoriesRepository {
    override async getPublished() {
      if (result instanceof Error) throw result;
      return result;
    }
  })();

describe('GetCatalogUseCase', () => {
  it('trae productos y categorías, cada una con el nombre de su sección del menú', async () => {
    const menu: PublishedMenu = {
      categories: [
        { id: 'k', name: 'Single Rose Bouquet', sectionId: 's' },
        { id: 'o', name: 'Others', sectionId: null },
      ],
      sections: [{ id: 's', name: 'Bouquets', categories: [{ id: 'k', name: 'Single Rose Bouquet' }] }],
    };
    const data = await new GetCatalogUseCase(products([rose]), categories(menu)).execute();
    expect(data).toEqual({
      products: [rose],
      categories: [
        { name: 'Single Rose Bouquet', section: 'Bouquets' },
        { name: 'Others', section: null },
      ],
    });
  });

  it('sin categorías la página sigue funcionando', async () => {
    const data = await new GetCatalogUseCase(products([rose]), categories(new Error('down'))).execute();
    expect(data).toEqual({ products: [rose], categories: [] });
  });

  it('si fallan los productos, falla', async () => {
    await expect(new GetCatalogUseCase(products(new Error('down')), categories({ categories: [], sections: [] })).execute()).rejects.toThrow('down');
  });
});
