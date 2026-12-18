import { describe, expect, it } from 'vitest';
import { ManagedFaqPage } from '../../domain/models/faq-page';
import { ManagedFaqPageRepository } from '../../domain/ports/managed-faq-page.repository';
import { StaticFaqPageRepository } from '../../infrastructure/adapters/static-faq-page.repository';
import { GetFaqPageUseCase } from './get-faq-page.use-case';

const managed: ManagedFaqPage = {
  banner: { title: 'FAQ E2E', subtitle: 'Sub' },
  sections: [{ title: 'Returns', items: [{ question: 'Can I return a box?', answer: 'Talk to sales.' }] }],
  closing: { title: 'More?', text: 'Ask us', ctaLabel: 'Talk to Sales' },
  bannerImageUrl: 'https://api/media/b.jpg',
};

class FakeManaged extends ManagedFaqPageRepository {
  constructor(private readonly result: ManagedFaqPage | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const run = (result: ManagedFaqPage | Error) => new GetFaqPageUseCase(new StaticFaqPageRepository(), new FakeManaged(result)).execute();

describe('GetFaqPageUseCase', () => {
  it('pone lo editado en el admin sobre el contenido por defecto', async () => {
    const page = await run(managed);
    expect(page.banner).toEqual({ title: 'FAQ E2E', subtitle: 'Sub', image: 'https://api/media/b.jpg' });
    expect(page.sections).toEqual(managed.sections);
    expect(page.closing).toEqual({ title: 'More?', text: 'Ask us', cta: { label: 'Talk to Sales', path: '/contact' } });
  });

  it('sin banner propio usa el del sitio', async () => {
    const page = await run({ ...managed, bannerImageUrl: null });
    expect(page.banner.image).toBe('images/page-banner.jpg');
  });

  it('si el backend falla, muestra el contenido por defecto', async () => {
    const page = await run(new Error('offline'));
    expect(page.sections.map((s) => s.title)).toEqual(['Our Farm and Products', 'Quotes and Orders', 'Payment', 'Shipping and Logistics']);
  });
});
