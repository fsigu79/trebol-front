/** Íconos disponibles para los pasos (nombres de Phosphor, conjunto cerrado). */
export type HowToBuyIcon = 'list-dashes' | 'user-check' | 'file' | 'map-trifold' | 'user-list' | 'list-checks';

export interface HowToBuyStep {
  icon: HowToBuyIcon;
  /** Sin número: la página numera los pasos en orden. */
  title: string;
  text: string;
}

/** Un camino de compra ("I Already Import From Ecuador", "I'm New to Importing"). */
export interface HowToBuyPath {
  /** Clave corta y estable para los ids del HTML (`existing`, `new`). */
  key: string;
  title: string;
  steps: HowToBuyStep[];
}

export interface PageLink {
  label: string;
  path: string;
}

/** Contenido de la página "How to Buy" (/how-to-buy). */
export interface HowToBuyPageContent {
  banner: { title: string; subtitle: string; image: string };
  paths: HowToBuyPath[];
  freight: { title: string; text: string; faq: { before: string; link: PageLink } };
  closing: { title: string; text: string; primary: PageLink; secondary: PageLink };
}
