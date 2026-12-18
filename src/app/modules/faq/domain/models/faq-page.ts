/** Una pregunta frecuente con su respuesta (texto plano). */
export interface FaqItem {
  question: string;
  answer: string;
}

/** Un bloque temático de preguntas ("Payment", "Shipping and Logistics"…). */
export interface FaqSection {
  title: string;
  items: FaqItem[];
}

/** Contenido de la página "Frequently Asked Questions" (/faq). */
export interface FaqPageContent {
  banner: { title: string; subtitle: string; image: string };
  sections: FaqSection[];
  closing: { title: string; text: string; cta: { label: string; path: string } };
}

/** Lo que se edita en el admin (GET /site/faq). bannerImageUrl null = usar el banner del sitio. */
export interface ManagedFaqPage {
  banner: { title: string; subtitle: string };
  sections: FaqSection[];
  closing: { title: string; text: string; ctaLabel: string };
  bannerImageUrl: string | null;
}

/** Pone lo editado en el admin sobre el contenido por defecto. Queda fijo el destino del botón final (Contact). */
export function withManagedFaq(defaults: FaqPageContent, managed: ManagedFaqPage | null): FaqPageContent {
  if (!managed?.sections.length) return defaults;
  return {
    banner: { title: managed.banner.title, subtitle: managed.banner.subtitle, image: managed.bannerImageUrl ?? defaults.banner.image },
    sections: managed.sections.map((s) => ({ title: s.title, items: s.items.map((i) => ({ question: i.question, answer: i.answer })) })),
    closing: {
      title: managed.closing.title,
      text: managed.closing.text,
      cta: { ...defaults.closing.cta, label: managed.closing.ctaLabel },
    },
  };
}
