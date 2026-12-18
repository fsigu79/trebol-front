import { describe, expect, it } from 'vitest';
import { StaticFarmPageRepository } from '../../infrastructure/adapters/static-farm-page.repository';
import { ManagedFarmPage } from '../../domain/models/farm-page';
import { ManagedFarmPageRepository } from '../../domain/ports/managed-farm-page.repository';
import { GetFarmPageUseCase } from './get-farm-page.use-case';

const managed: ManagedFarmPage = {
  banner: { title: 'Our Farm E2E', subtitle: 'Sub' },
  stats: [{ value: '30', label: 'Years' }],
  story: { title: 'Story', text: 'Text', growing: { title: 'Grow', intro: '', points: [{ label: 'Sun', text: 'Lots' }] } },
  pillars: [
    { title: 'P1', text: 'T1' },
    { title: 'P2', text: 'T2' },
    { title: 'P3', text: 'T3' },
  ],
  difference: { title: 'Diff', intro: 'Intro', items: [{ title: 'A', text: 'B' }] },
  videos: {
    title: 'Videos',
    text: '',
    channel: { label: 'Channel', url: 'https://youtube.com/@trebol' },
    items: [
      { id: '1', title: 'One', url: 'https://www.youtube.com/watch?v=AHplyuSiSzg' },
      { id: '2', title: 'Two', url: 'https://vimeo.com/2' },
    ],
  },
  closing: { title: 'Close', text: 'Now' },
  images: { banner: 'https://api/media/b.jpg', 'story-main': null, 'story-detail': 'https://api/media/d.jpg', difference: null },
};

class FakeManaged extends ManagedFarmPageRepository {
  constructor(private readonly result: ManagedFarmPage | Error) {
    super();
  }
  override async get() {
    if (this.result instanceof Error) throw this.result;
    return this.result;
  }
}

const run = (result: ManagedFarmPage | Error) =>
  new GetFarmPageUseCase(new StaticFarmPageRepository(), new FakeManaged(result)).execute();

describe('GetFarmPageUseCase', () => {
  it('pone lo editado en el admin sobre el contenido por defecto', async () => {
    const page = await run(managed);
    expect(page.banner).toEqual({ title: 'Our Farm E2E', subtitle: 'Sub', image: 'https://api/media/b.jpg' });
    expect(page.stats).toEqual([{ value: '30', label: 'Years' }]);
    // Sin imagen propia, la del sitio.
    expect(page.story.images).toEqual({ main: 'images/farm/fields.jpg', detail: 'https://api/media/d.jpg' });
    expect(page.difference.image).toBe('images/farm/worker.jpg');
    // The preview comes from YouTube; a link that isn't a YouTube video has none.
    expect(page.videos.items.map((v) => [v.title, v.youtubeId])).toEqual([
      ['One', 'AHplyuSiSzg'],
      ['Two', null],
    ]);
  });

  it('conserva el enlace del primer pilar y los botones del llamado final', async () => {
    const page = await run(managed);
    expect(page.pillars[0]).toMatchObject({ title: 'P1', link: { link: { path: '/quality' } } });
    expect(page.pillars[1].link).toBeUndefined();
    expect(page.closing).toMatchObject({ title: 'Close', text: 'Now', primary: { path: '/shop-all' }, secondary: { path: '/contact' } });
  });

  it('si el backend falla, muestra el contenido por defecto', async () => {
    const page = await run(new Error('offline'));
    expect(page.banner.title).toBe('Our Farm');
    expect(page.pillars).toHaveLength(3);
  });
});
