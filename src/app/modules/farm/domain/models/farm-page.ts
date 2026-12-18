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
    /** youtubeId null = not a YouTube video link: a dark box with a play icon that opens the link. */
    items: { title: string; url: string; youtubeId: string | null }[];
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

const YOUTUBE_ID = /^[\w-]{11}$/;

/** The id of a YouTube video link (watch, youtu.be, shorts, embed, live), or null if it isn't one. */
export function youtubeVideoId(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^(www|m)\./, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = parsed.pathname.split('/')[1] ?? null;
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = parsed.pathname === '/watch' ? parsed.searchParams.get('v') : (/^\/(?:embed|shorts|live)\/([^/]+)/.exec(parsed.pathname)?.[1] ?? null);
  }
  return id && YOUTUBE_ID.test(id) ? id : null;
}

/** The preview image YouTube publishes for a video. */
export const youtubePoster = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** The privacy-enhanced player, started on click. Only for ids that passed youtubeVideoId. */
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;

type Text = { title: string; text: string };

/** Lo que se edita en el admin (GET /site/farm). null en una imagen = usar la del sitio. */
export interface ManagedFarmPage {
  banner: { title: string; subtitle: string };
  stats: { value: string; label: string }[];
  story: { title: string; text: string; growing: { title: string; intro: string; points: { label: string; text: string }[] } };
  pillars: Text[];
  difference: { title: string; intro: string; items: Text[] };
  videos: {
    title: string;
    text: string;
    channel: { label: string; url: string };
    items: { id: string; title: string; url: string }[];
  };
  closing: Text;
  images: { banner: string | null; 'story-main': string | null; 'story-detail': string | null; difference: string | null };
}

/**
 * Pone lo editado en el admin sobre el contenido por defecto. Sin imagen propia se usa la del sitio.
 * Quedan fijos los botones del llamado final y el enlace del pilar que lo tenga (por posición).
 */
export function withManagedFarm(defaults: FarmPageContent, managed: ManagedFarmPage | null): FarmPageContent {
  if (!managed?.pillars.length) return defaults;
  const img = managed.images;
  return {
    banner: { title: managed.banner.title, subtitle: managed.banner.subtitle, image: img.banner ?? defaults.banner.image },
    stats: managed.stats.map((s) => ({ value: s.value, label: s.label })),
    story: {
      title: managed.story.title,
      text: managed.story.text,
      images: {
        main: img['story-main'] ?? defaults.story.images.main,
        detail: img['story-detail'] ?? defaults.story.images.detail,
      },
      growing: {
        title: managed.story.growing.title,
        intro: managed.story.growing.intro,
        points: managed.story.growing.points.map((p) => ({ label: p.label, text: p.text })),
      },
    },
    pillars: managed.pillars.map((p, i) => ({
      title: p.title,
      text: p.text,
      ...(defaults.pillars[i]?.link ? { link: defaults.pillars[i].link } : {}),
    })),
    difference: {
      title: managed.difference.title,
      intro: managed.difference.intro,
      image: img.difference ?? defaults.difference.image,
      items: managed.difference.items.map((item) => ({ title: item.title, text: item.text })),
    },
    videos: {
      title: managed.videos.title,
      text: managed.videos.text,
      channel: { label: managed.videos.channel.label, url: managed.videos.channel.url },
      items: managed.videos.items.map((v) => ({ title: v.title, url: v.url, youtubeId: youtubeVideoId(v.url) })),
    },
    closing: { ...defaults.closing, title: managed.closing.title, text: managed.closing.text },
  };
}
