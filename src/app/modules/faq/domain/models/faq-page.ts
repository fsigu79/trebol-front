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
