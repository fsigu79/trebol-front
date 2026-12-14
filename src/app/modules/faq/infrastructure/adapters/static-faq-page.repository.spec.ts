import { describe, expect, it } from 'vitest';
import { slugify } from '@shared/utils/slugify';
import { StaticFaqPageRepository } from './static-faq-page.repository';

describe('StaticFaqPageRepository', () => {
  it('cada sección y cada pregunta da un id (slug) único en la página', async () => {
    const content = await new StaticFaqPageRepository().get();
    const ids = content.sections.flatMap((s) => [s.title, ...s.items.map((i) => i.question)]).map((text) => slugify(text));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => id.length > 0)).toBe(true);
  });

  it('trae las cuatro secciones del diseño, todas con preguntas y respuestas', async () => {
    const { sections } = await new StaticFaqPageRepository().get();
    expect(sections.map((s) => s.title)).toEqual(['Our Farm and Products', 'Quotes and Orders', 'Payment', 'Shipping and Logistics']);
    expect(sections.flatMap((s) => s.items).every((i) => i.question.trim() && i.answer.trim())).toBe(true);
  });
});
