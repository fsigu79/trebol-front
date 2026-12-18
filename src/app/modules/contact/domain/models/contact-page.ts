/** Una persona del equipo de ventas. */
export interface SalesPerson {
  /** El del backend (null en el contenido por defecto). */
  id?: string;
  name: string;
  role: string;
  /** Tal como se muestra: "+593 99 869 8662". */
  whatsapp: string;
  email: string;
  /** '' = sin foto: se muestra un marcador. */
  photo: string;
}

/** Contenido de "Contact Us" (textos, equipo, horario, ubicación). */
export interface ContactPageContent {
  banner: { title: string; subtitle: string; image: string };
  form: { title: string; subtitle: string };
  success: { title: string; text: string };
  team: { title: string; subtitle: string; people: SalesPerson[] };
  hours: { label: string; text: string };
  location: {
    title: string;
    farm: { title: string; text: string };
    office: { title: string; text: string };
    /** Lo que se busca en Google Maps para el mapa. */
    mapQuery: string;
  };
  closing: { title: string; faqText: string; faqLabel: string; ctaLabel: string };
}

/** "+593 99 869 8662" → "https://wa.me/593998698662" (null si no hay número). */
export function whatsappUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 ? `https://wa.me/${digits}` : null;
}

/** Mapa embebido de Google Maps para una búsqueda (no requiere API key). */
export function mapEmbedUrl(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=en&output=embed`;
}

/** Abrir la ubicación en Google Maps (app o pestaña nueva). */
export function mapLinkUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Lo que se edita en el admin (GET /site/contact). null en una imagen = usar la del sitio. */
export interface ManagedContactPage {
  banner: { title: string; subtitle: string; imageUrl: string | null };
  team: {
    title: string;
    subtitle: string;
    people: { id: string; name: string; role: string; whatsapp: string; email: string; photoUrl: string | null }[];
  };
  hours: { label: string; text: string };
}

/**
 * Pone lo editado en el admin sobre el contenido por defecto. Sin banner propio se usa el del sitio;
 * una persona sin foto muestra un marcador.
 */
export function withManagedContent(defaults: ContactPageContent, managed: ManagedContactPage | null): ContactPageContent {
  if (!managed?.team.people.length) return defaults;
  return {
    ...defaults,
    banner: {
      title: managed.banner.title,
      subtitle: managed.banner.subtitle,
      image: managed.banner.imageUrl ?? defaults.banner.image,
    },
    team: {
      title: managed.team.title,
      subtitle: managed.team.subtitle,
      people: managed.team.people.map((p) => ({
        id: p.id,
        name: p.name,
        role: p.role,
        whatsapp: p.whatsapp,
        email: p.email,
        photo: p.photoUrl ?? '',
      })),
    },
    hours: { label: managed.hours.label, text: managed.hours.text },
  };
}
