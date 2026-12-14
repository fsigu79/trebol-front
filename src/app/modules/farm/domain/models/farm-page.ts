/** Enlace interno (para routerLink). */
export interface PageLink {
  label: string;
  path: string;
  fragment?: string;
}

/** Contenido de "Our Farm". */
export interface FarmPageContent {
  banner: { title: string; subtitle: string; image: string };
  /** Cifras de la franja superior ("1997 · Founded in February"). */
  stats: { value: string; label: string }[];
  story: {
    title: string;
    text: string;
    images: { main: string; detail: string };
    growing: { title: string; intro: string; points: { label: string; text: string }[] };
  };
  /** Responsible Practices / Our Mission / Our Purpose. */
  pillars: { title: string; text: string; link?: { before: string; link: PageLink; after: string } }[];
  difference: { title: string; intro: string; image: string; items: { title: string; text: string }[] };
  videos: {
    title: string;
    text: string;
    channel: { label: string; url: string };
    items: { title: string; thumbnail: string; url: string }[];
  };
  closing: { title: string; text: string; primary: PageLink; secondary: PageLink };
}

/** Solo enlaces http(s) se abren hacia afuera; cualquier otra cosa queda en null. */
export function safeExternalUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
  } catch {
    return null;
  }
}
