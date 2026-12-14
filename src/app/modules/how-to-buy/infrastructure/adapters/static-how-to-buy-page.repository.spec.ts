import { describe, expect, it } from 'vitest';
import { slugify } from '@shared/utils/slugify';
import { StaticHowToBuyPageRepository } from './static-how-to-buy-page.repository';

describe('StaticHowToBuyPageRepository', () => {
  it('los pasos dan ids únicos aunque se repita un título entre caminos ("Share your details")', async () => {
    const { paths } = await new StaticHowToBuyPageRepository().get();
    const ids = paths.flatMap((p) => [p.key, ...p.steps.map((s) => `${p.key}-${slugify(s.title)}`)]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('trae los dos caminos del diseño (3 y 4 pasos) y enlaza a las páginas internas', async () => {
    const content = await new StaticHowToBuyPageRepository().get();
    expect(content.paths.map((p) => p.steps.length)).toEqual([3, 4]);
    expect([content.freight.faq.link, content.closing.primary, content.closing.secondary].every((l) => l.path.startsWith('/'))).toBe(true);
  });
});
