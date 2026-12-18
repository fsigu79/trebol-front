import { describe, expect, it } from 'vitest';
import { ManagedHowToBuyPage } from '../../domain/models/how-to-buy-page';
import { ManagedHowToBuyPageRepository } from '../../domain/ports/managed-how-to-buy-page.repository';
import { StaticHowToBuyPageRepository } from '../../infrastructure/adapters/static-how-to-buy-page.repository';
import { GetHowToBuyPageUseCase } from './get-how-to-buy-page.use-case';

const managed: ManagedHowToBuyPage = {
  banner: { title: 'Buy E2E', subtitle: 'Sub' },
  paths: [
    { title: 'Already importing', steps: [{ icon: 'envelope-simple', title: 'Write to us', text: 'Email' }] },
    {
      title: 'New here',
      steps: [
        { icon: 'map-trifold', title: 'Register', text: 'First' },
        { icon: 'truck', title: 'Ship', text: 'By sea' },
      ],
    },
  ],
  freight: { title: 'Freight', text: 'FOB Quito', faqBefore: 'Questions?', faqLabel: 'Read the FAQ' },
  closing: { title: 'Ready?', text: 'Talk to us' },
  bannerImageUrl: 'https://api/media/b.jpg',
};

class FakeManaged extends ManagedHowToBuyPageRepository {
  constructor(private readonly result: ManagedHowToBuyPage | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const run = (result: ManagedHowToBuyPage | Error) =>
  new GetHowToBuyPageUseCase(new StaticHowToBuyPageRepository(), new FakeManaged(result)).execute();

describe('GetHowToBuyPageUseCase', () => {
  it('pone lo editado en el admin sobre el contenido por defecto', async () => {
    const page = await run(managed);
    expect(page.banner).toEqual({ title: 'Buy E2E', subtitle: 'Sub', image: 'https://api/media/b.jpg' });
    expect(page.paths.map((p) => [p.key, p.title, p.steps.length])).toEqual([
      ['existing', 'Already importing', 1],
      ['new', 'New here', 2],
    ]);
    expect(page.paths[1].steps[1]).toEqual({ icon: 'truck', title: 'Ship', text: 'By sea' });
    expect(page.freight.faq).toEqual({ before: 'Questions?', link: { label: 'Read the FAQ', path: '/faq' } });
  });

  it('conserva los botones del llamado final y, sin banner propio, el del sitio', async () => {
    const page = await run({ ...managed, bannerImageUrl: null });
    expect(page.banner.image).toBe('images/page-banner.jpg');
    expect(page.closing).toMatchObject({ title: 'Ready?', primary: { path: '/shop-all' }, secondary: { path: '/contact' } });
  });

  it('si el backend falla, muestra el contenido por defecto', async () => {
    const page = await run(new Error('offline'));
    expect(page.banner.title).toBe('How to Buy');
    expect(page.paths.map((p) => p.steps.length)).toEqual([3, 4]);
  });
});
