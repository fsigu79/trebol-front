export interface PageLink {
  label: string;
  path: string;
}

/** Íconos de los pasos "From Field to Quito" (nombres de Phosphor, conjunto cerrado). */
export type QualityStepIcon = 'scissors' | 'drop' | 'cube' | 'thermometer-cold';

/** Contenido de la página "Our Quality Standards" (/quality). */
export interface QualityPageContent {
  banner: { title: string; subtitle: string; image: string };
  /** Clasificación: texto, tabla parámetro → estándar y nota. */
  grading: {
    title: string;
    intro: string;
    table: { headers: [string, string]; rows: { parameter: string; standard: string }[] };
    note: string;
  };
  /** Bloques de texto junto a una foto (control diario). */
  dailyControl: { items: { title: string; text: string }[]; image: { url: string; alt: string } };
  /** Recorrido de cada envío, en orden. */
  path: { title: string; text: string; steps: { icon: QualityStepIcon; title: string; text: string }[] };
  coldChain: { title: string; text: string; measures: string[] };
  traceability: { title: string; intro: string; points: string[]; outro: string; image: { url: string; alt: string } };
  certifications: {
    title: string;
    items: { name: string; text: string; logo: string; logoWidth: number }[];
    affiliation: { before: string; name: string; after: string };
  };
  closing: { title: string; text: string; primary: PageLink; secondary: PageLink };
}

type Text = { title: string; text: string };

/** Lo que se edita en el admin (GET /site/quality). null en una imagen = usar la del sitio. */
export interface ManagedQualityPage {
  banner: { title: string; subtitle: string };
  grading: { title: string; intro: string; headers: [string, string]; rows: { parameter: string; standard: string }[]; note: string };
  dailyControl: { items: Text[]; imageAlt: string };
  path: { title: string; text: string; steps: (Text & { icon: QualityStepIcon })[] };
  coldChain: { title: string; text: string; measures: string[] };
  traceability: { title: string; intro: string; points: string[]; outro: string; imageAlt: string };
  certifications: { title: string; items: { name: string; text: string }[]; affiliation: { before: string; name: string; after: string } };
  closing: Text;
  images: { banner: string | null; 'daily-control': string | null; traceability: string | null };
}

/**
 * Pone lo editado en el admin sobre el contenido por defecto. Sin imagen propia se usa la del sitio.
 * Quedan fijos los logos de las certificaciones (por posición) y los botones del llamado final.
 */
export function withManagedQuality(defaults: QualityPageContent, managed: ManagedQualityPage | null): QualityPageContent {
  if (!managed?.certifications.items.length) return defaults;
  const img = managed.images;
  return {
    banner: { title: managed.banner.title, subtitle: managed.banner.subtitle, image: img.banner ?? defaults.banner.image },
    grading: {
      title: managed.grading.title,
      intro: managed.grading.intro,
      table: { headers: [managed.grading.headers[0], managed.grading.headers[1]], rows: managed.grading.rows.map((r) => ({ ...r })) },
      note: managed.grading.note,
    },
    dailyControl: {
      items: managed.dailyControl.items.map((i) => ({ title: i.title, text: i.text })),
      image: { url: img['daily-control'] ?? defaults.dailyControl.image.url, alt: managed.dailyControl.imageAlt },
    },
    path: {
      title: managed.path.title,
      text: managed.path.text,
      steps: managed.path.steps.map((s) => ({ icon: s.icon, title: s.title, text: s.text })),
    },
    coldChain: { title: managed.coldChain.title, text: managed.coldChain.text, measures: [...managed.coldChain.measures] },
    traceability: {
      title: managed.traceability.title,
      intro: managed.traceability.intro,
      points: [...managed.traceability.points],
      outro: managed.traceability.outro,
      image: { url: img.traceability ?? defaults.traceability.image.url, alt: managed.traceability.imageAlt },
    },
    certifications: {
      title: managed.certifications.title,
      items: managed.certifications.items.map((item, i) => ({
        name: item.name,
        text: item.text,
        logo: defaults.certifications.items[i]?.logo ?? '',
        logoWidth: defaults.certifications.items[i]?.logoWidth ?? 200,
      })),
      affiliation: { ...managed.certifications.affiliation },
    },
    closing: { ...defaults.closing, title: managed.closing.title, text: managed.closing.text },
  };
}
