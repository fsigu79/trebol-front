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
