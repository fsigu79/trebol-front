import { describe, expect, it } from 'vitest';
import { slugify } from '@shared/utils/slugify';
import { StaticQualityPageRepository } from './static-quality-page.repository';

describe('StaticQualityPageRepository', () => {
  it('los ítems repetidos dan ids únicos (pasos, medidas de cadena de frío, certificaciones, filas de la tabla)', async () => {
    const c = await new StaticQualityPageRepository().get();
    for (const list of [
      c.path.steps.map((s) => s.title),
      c.coldChain.measures,
      c.certifications.items.map((i) => i.name),
      c.grading.table.rows.map((r) => r.parameter),
      c.dailyControl.items.map((i) => i.title),
    ]) {
      const ids = list.map((t) => slugify(t));
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('trae las secciones del diseño y enlaza a páginas internas', async () => {
    const c = await new StaticQualityPageRepository().get();
    expect(c.grading.table.rows).toHaveLength(4);
    expect(c.path.steps.map((s) => s.title)).toEqual(['Harvest', 'Hydration', 'Packing', 'Cold Transport']);
    expect(c.coldChain.measures).toHaveLength(4);
    expect([c.closing.primary.path, c.closing.secondary.path].every((p) => p.startsWith('/'))).toBe(true);
  });
});
