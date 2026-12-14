/** Una persona del equipo de ventas. */
export interface SalesPerson {
  name: string;
  role: string;
  /** Tal como se muestra: "+593 99 869 8662". */
  whatsapp: string;
  email: string;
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
