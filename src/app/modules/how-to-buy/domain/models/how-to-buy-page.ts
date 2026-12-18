/** Íconos disponibles para los pasos (nombres de Phosphor, conjunto cerrado; el mismo que el backend). */
export type HowToBuyIcon =
  | 'list-dashes'
  | 'user-check'
  | 'file'
  | 'map-trifold'
  | 'user-list'
  | 'list-checks'
  | 'envelope-simple'
  | 'chat-circle-text'
  | 'handshake'
  | 'truck'
  | 'airplane-tilt'
  | 'package';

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

type Text = { title: string; text: string };

/** Lo que se edita en el admin (GET /site/how-to-buy). bannerImageUrl null = usar el banner del sitio. */
export interface ManagedHowToBuyPage {
  banner: { title: string; subtitle: string };
  paths: { title: string; steps: (Text & { icon: HowToBuyIcon })[] }[];
  freight: { title: string; text: string; faqBefore: string; faqLabel: string };
  closing: Text;
  bannerImageUrl: string | null;
}

/**
 * Pone lo editado en el admin sobre el contenido por defecto. Quedan fijos las claves de los caminos
 * (para los ids del HTML), el destino del enlace al FAQ y los botones del llamado final.
 */
export function withManagedHowToBuy(defaults: HowToBuyPageContent, managed: ManagedHowToBuyPage | null): HowToBuyPageContent {
  if (managed?.paths.length !== defaults.paths.length) return defaults;
  return {
    banner: { title: managed.banner.title, subtitle: managed.banner.subtitle, image: managed.bannerImageUrl ?? defaults.banner.image },
    paths: defaults.paths.map((path, i) => ({
      key: path.key,
      title: managed.paths[i].title,
      steps: managed.paths[i].steps.map((s) => ({ icon: s.icon, title: s.title, text: s.text })),
    })),
    freight: {
      title: managed.freight.title,
      text: managed.freight.text,
      faq: { before: managed.freight.faqBefore, link: { ...defaults.freight.faq.link, label: managed.freight.faqLabel } },
    },
    closing: { ...defaults.closing, title: managed.closing.title, text: managed.closing.text },
  };
}
