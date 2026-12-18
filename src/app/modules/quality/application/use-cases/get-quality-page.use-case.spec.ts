import { describe, expect, it } from 'vitest';
import { StaticQualityPageRepository } from '../../infrastructure/adapters/static-quality-page.repository';
import { ManagedQualityPage } from '../../domain/models/quality-page';
import { ManagedQualityPageRepository } from '../../domain/ports/managed-quality-page.repository';
import { GetQualityPageUseCase } from './get-quality-page.use-case';

const managed: ManagedQualityPage = {
  banner: { title: 'Quality E2E', subtitle: 'Sub' },
  grading: { title: 'Grading', intro: '', headers: ['Param', 'Std'], rows: [{ parameter: 'Stem', standard: '8 mm' }], note: '' },
  dailyControl: { items: [{ title: 'Daily', text: 'Every day' }], imageAlt: 'Inspecting' },
  path: { title: 'Path', text: '', steps: [{ icon: 'drop', title: 'Hydrate', text: 'Water' }] },
  coldChain: { title: 'Cold', text: '', measures: ['Record'] },
  traceability: { title: 'Trace', intro: '', points: ['Date'], outro: '', imageAlt: 'Bunching' },
  certifications: {
    title: 'Certified',
    items: [
      { name: 'Flor Ecuador E2E', text: 'A' },
      { name: 'BASC E2E', text: 'B' },
    ],
    affiliation: { before: 'Member of', name: 'Expoflores', after: '.' },
  },
  closing: { title: 'Questions?', text: 'Ask us' },
  images: { banner: null, 'daily-control': 'https://api/media/d.jpg', traceability: null },
};

class FakeManaged extends ManagedQualityPageRepository {
  constructor(private readonly result: ManagedQualityPage | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const run = (result: ManagedQualityPage | Error) =>
  new GetQualityPageUseCase(new StaticQualityPageRepository(), new FakeManaged(result)).execute();

describe('GetQualityPageUseCase', () => {
  it('pone lo editado en el admin sobre el contenido por defecto', async () => {
    const page = await run(managed);
    expect(page.banner).toEqual({ title: 'Quality E2E', subtitle: 'Sub', image: 'images/page-banner.jpg' });
    expect(page.grading.table).toEqual({ headers: ['Param', 'Std'], rows: [{ parameter: 'Stem', standard: '8 mm' }] });
    expect(page.dailyControl.image).toEqual({ url: 'https://api/media/d.jpg', alt: 'Inspecting' });
    expect(page.traceability.image).toEqual({ url: 'images/quality/traceability.jpg', alt: 'Bunching' });
    expect(page.path.steps).toEqual([{ icon: 'drop', title: 'Hydrate', text: 'Water' }]);
  });

  it('conserva los logos de las certificaciones y los botones del llamado final', async () => {
    const page = await run(managed);
    expect(page.certifications.items.map((i) => [i.name, i.logo])).toEqual([
      ['Flor Ecuador E2E', 'images/badges/flor-ecuador.png'],
      ['BASC E2E', 'images/badges/basc.png'],
    ]);
    expect(page.closing).toMatchObject({ title: 'Questions?', primary: { path: '/shop-all' }, secondary: { path: '/contact' } });
  });

  it('si el backend falla, muestra el contenido por defecto', async () => {
    const page = await run(new Error('offline'));
    expect(page.banner.title).toBe('Our Quality Standards');
    expect(page.grading.table.rows).toHaveLength(4);
  });
});
