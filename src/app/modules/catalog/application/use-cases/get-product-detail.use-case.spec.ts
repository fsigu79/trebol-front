import { describe, expect, it, vi } from 'vitest';
import { ProductDetail } from '../../domain/models/product-detail';
import { CatalogProductsRepository } from '../../domain/ports/catalog-products.repository';
import { GetProductDetailUseCase } from './get-product-detail.use-case';

const detail = { id: '1', slug: 'freedom-rose', name: 'Freedom Rose' } as ProductDetail;

const repo = (getBySlug: (slug: string) => Promise<ProductDetail | null>) =>
  new (class extends CatalogProductsRepository {
    override getAll = vi.fn();
    override getBySlug = vi.fn(getBySlug);
  })();

describe('GetProductDetailUseCase', () => {
  it('busca por el slug normalizado', async () => {
    const products = repo(async () => detail);
    expect(await new GetProductDetailUseCase(products).execute(' Freedom-Rose ')).toBe(detail);
    expect(products.getBySlug).toHaveBeenCalledWith('freedom-rose');
  });

  it('un slug con formato inválido es "no encontrado" sin llamar al backend', async () => {
    const products = repo(async () => detail);
    expect(await new GetProductDetailUseCase(products).execute('../admin')).toBeNull();
    expect(await new GetProductDetailUseCase(products).execute('a--b')).toBeNull();
    expect(products.getBySlug).not.toHaveBeenCalled();
  });

  it('propaga los errores del backend (la página muestra "reintentar")', async () => {
    const products = repo(async () => {
      throw new Error('down');
    });
    await expect(new GetProductDetailUseCase(products).execute('freedom-rose')).rejects.toThrow('down');
  });
});
