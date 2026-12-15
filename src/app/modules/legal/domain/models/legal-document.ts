/** Documentos legales del sitio. */
export type LegalDocumentKind = 'privacy-policy' | 'terms-of-use';

/**
 * El documento tal como se edita en el admin (y como lo devuelve el backend): el cuerpo de cada
 * sección es texto con un formato mínimo, que `parseLegalBody` convierte en bloques:
 * - una línea en blanco separa párrafos; un salto de línea simple es un salto dentro del párrafo;
 * - un bloque en el que todas las líneas empiezan con "- " es una lista con viñetas;
 * - `[texto](/ruta)` es un enlace (a una página del sitio, https://, mailto: o tel:).
 */
export interface LegalDocumentSource {
  title: string;
  subtitle: string;
  /** 'YYYY-MM-DD', o null si todavía no se eligió en el admin. */
  lastUpdated: string | null;
  sections: { title: string; body: string }[];
}

/** Un tramo de texto; con `href`, es un enlace. */
export interface LegalText {
  text: string;
  href?: string;
}

/** Una línea de texto (con sus enlaces). */
export type LegalLine = LegalText[];

/** Párrafo (una o más líneas) o lista con viñetas. */
export type LegalBlock = { kind: 'paragraph'; lines: LegalLine[] } | { kind: 'list'; items: LegalLine[] };

export interface LegalSection {
  /** Sin número: la página numera las secciones en orden ("1. Who We Are"). */
  title: string;
  blocks: LegalBlock[];
}

/** Contenido de una página legal (/privacy-policy, /terms-of-use). */
export interface LegalDocument {
  banner: { title: string; subtitle: string; image: string };
  /** Lo que se muestra después de "Last updated:" ("December 14, 2026"); null: no se muestra la línea. */
  lastUpdated: string | null;
  sections: LegalSection[];
}

export const LEGAL_BANNER_IMAGE = 'images/page-banner.jpg';

const LINK = /\[([^\]\n]+)\]\(([^)\s]*)\)/g;
/** Mismos destinos que acepta el backend: #ancla, /ruta, http(s)://, mailto: o tel:. */
const SAFE_HREF = /^(#[\w-]*|\/(?!\/)[^\s]*|https?:\/\/[^\s/$.?#][^\s]*|mailto:[^\s@]+@[^\s@]+|tel:\+?[\d\s()-]{6,})$/i;

/** Una línea con sus enlaces `[texto](destino)`; un destino no permitido queda como texto. */
export function parseLegalLine(line: string): LegalLine {
  const parts: LegalLine = [];
  let last = 0;
  for (const match of line.matchAll(LINK)) {
    const [whole, label, href] = match;
    if (!SAFE_HREF.test(href)) continue;
    if (match.index > last) parts.push({ text: line.slice(last, match.index) });
    parts.push({ text: label, href });
    last = match.index + whole.length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}

export function parseLegalBody(body: string): LegalBlock[] {
  return body
    .replace(/\r\n?/g, '\n')
    .split(/\n\s*\n/)
    .map((chunk) => chunk.split('\n').map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0)
    .map((lines): LegalBlock =>
      lines.every((line) => line.startsWith('- '))
        ? { kind: 'list', items: lines.map((line) => parseLegalLine(line.slice(2).trim())) }
        : { kind: 'paragraph', lines: lines.map(parseLegalLine) },
    );
}

/** 'YYYY-MM-DD' → "December 14, 2026" (sin correrse un día por la zona horaria). Otra cosa → null. */
export function formatLegalDate(iso: string | null | undefined): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function toLegalDocument(source: LegalDocumentSource): LegalDocument {
  return {
    banner: { title: source.title, subtitle: source.subtitle, image: LEGAL_BANNER_IMAGE },
    lastUpdated: formatLegalDate(source.lastUpdated),
    sections: source.sections.map((s) => ({ title: s.title, blocks: parseLegalBody(s.body) })),
  };
}

/** Textos entre corchetes ("[privacy email]") que siguen sin completar: no se debe publicar así. */
export function pendingPlaceholders(document: LegalDocument): string[] {
  const lines = document.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === 'paragraph' ? b.lines : b.items)));
  // Sin fecha de actualización también falta un dato: se informa como "[date]".
  const texts = [document.lastUpdated ?? '[date]', ...lines.flatMap((line) => line.filter((t) => !t.href).map((t) => t.text))];
  return [...new Set(texts.flatMap((t) => t.match(/\[[^\]]+\]/g) ?? []))];
}
