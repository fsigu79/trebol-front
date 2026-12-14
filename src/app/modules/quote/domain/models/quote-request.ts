import { DomainError } from '@shared/domain/domain-error';
import { DIAL_CODES } from './countries';

/** "quote": Get Your Quote, con productos. "contact": Contact Us, solo el mensaje. */
export type QuoteRequestType = 'quote' | 'contact';

/** Lo que llena el cliente en "Get Your Quote" o en "Contact Us". */
export interface QuoteRequestInput {
  /** Por defecto "quote". */
  type?: QuoteRequestType;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  country: string;
  /** Ya en formato internacional (+593…), o null si no es válido. */
  phone: string | null;
  /** null = no respondió. */
  importsFromEcuador: boolean | null;
  message: string;
  productIds: string[];
  /** Trampa para bots (campo oculto): las personas lo dejan vacío. */
  website?: string;
}

/** Lo que se envía al backend (POST /quote-requests). */
export interface QuoteRequestPayload {
  firstName: string;
  lastName: string;
  company: string | null;
  email: string;
  country: string;
  phone: string;
  importsFromEcuador: boolean;
  message: string | null;
  productIds: string[];
  /** Solo en mensajes de contacto (sin productos); una cotización no lo manda. */
  type?: 'contact';
  /** Solo si un bot llenó el campo oculto; el backend lo descarta en silencio. */
  website?: string;
}

export const QUOTE_LIMITS = { name: 80, company: 120, email: 254, message: 2000, products: 100 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// --- Reglas contra entradas maliciosas (las mismas que aplica el backend, que es la defensa real) ---
/** Caracteres de control (C0/C1). En el mensaje se permiten \n, \r y \t. */
const CONTROL = /[\u0000-\u001F\u007F-\u009F]/u;
const CONTROL_IN_MESSAGE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/u;
/** Caracteres que invierten la dirección del texto (pueden disfrazar contenido). */
const BIDI = /[‪-‮⁦-⁩]/u;
/** Caracteres invisibles de ancho cero. */
const ZERO_WIDTH = /[​-‍﻿]/u;
/** Letras (con tildes), espacios, apóstrofos, puntos y guiones; empieza con letra. */
const NAME = /^[\p{L}\p{M}][\p{L}\p{M}\s'’.\-]*$/u;
const URL_LIKE = /(https?:\/\/|www\.)/i;

const INVISIBLE_MESSAGE = 'Remove special or invisible characters.';
const NAME_MESSAGE = 'Use only letters, spaces, apostrophes, periods or hyphens.';

/** NFC + sin espacios en los extremos, como lo guarda el backend. */
const clean = (value: string) => value.normalize('NFC').trim();
/** Texto de una línea con caracteres prohibidos. */
const hasForbidden = (value: string) => CONTROL.test(value) || BIDI.test(value) || ZERO_WIDTH.test(value);

function emailIsValid(email: string): boolean {
  if (!EMAIL.test(email) || email.length > QUOTE_LIMITS.email || /\s/.test(email)) return false;
  const parts = email.split('@');
  return parts.length === 2 && parts[0].length <= 64;
}

function nameError(value: string): string | undefined {
  if (hasForbidden(value)) return INVISIBLE_MESSAGE;
  if (value.length > QUOTE_LIMITS.name) return `Use at most ${QUOTE_LIMITS.name} characters.`;
  if (!NAME.test(value)) return NAME_MESSAGE;
  return undefined;
}

/** Qué campo está mal (para marcarlo en el formulario) y por qué. */
export type QuoteField = keyof Omit<QuoteRequestInput, 'productIds' | 'website' | 'type'> | 'products';
export type QuoteErrors = Partial<Record<QuoteField, string>>;

/** Valida y normaliza. Mensajes en inglés: el sitio es en inglés. */
export function validateQuoteRequest(input: QuoteRequestInput): { payload: QuoteRequestPayload | null; errors: QuoteErrors } {
  const errors: QuoteErrors = {};
  const firstName = clean(input.firstName);
  const lastName = clean(input.lastName);
  const company = clean(input.company);
  const email = clean(input.email).toLowerCase();
  const message = clean(input.message);
  const isContact = input.type === 'contact';
  // Un mensaje de contacto no lleva productos.
  const productIds = isContact ? [] : [...new Set(input.productIds)];

  if (!firstName) errors.firstName = 'Please enter your first name.';
  else errors.firstName = nameError(firstName);
  if (!lastName) errors.lastName = 'Please enter your last name.';
  else errors.lastName = nameError(lastName);
  if (hasForbidden(company)) errors.company = INVISIBLE_MESSAGE;
  else if (company.length > QUOTE_LIMITS.company) errors.company = `Use at most ${QUOTE_LIMITS.company} characters.`;
  else if (/[<>]/.test(company) || URL_LIKE.test(company)) errors.company = "Don't include links or the characters < >.";
  if (!email) errors.email = 'Please enter your email address.';
  else if (hasForbidden(email) || !emailIsValid(email)) errors.email = 'Please enter a valid email address.';
  if (!DIAL_CODES[input.country]) errors.country = 'Please choose your country.';
  if (!input.phone) errors.phone = 'Please enter a valid phone number.';
  if (input.importsFromEcuador === null) errors.importsFromEcuador = 'Please choose Yes or No.';
  if (CONTROL_IN_MESSAGE.test(message) || BIDI.test(message)) errors.message = INVISIBLE_MESSAGE;
  else if (message.length > QUOTE_LIMITS.message) errors.message = `Use at most ${QUOTE_LIMITS.message} characters.`;
  if (isContact) {
    // sin productos
  } else if (!productIds.length) errors.products = 'Add at least one product to your quote list.';
  else if (productIds.length > QUOTE_LIMITS.products) errors.products = `You can request up to ${QUOTE_LIMITS.products} products.`;

  // Quita las claves sin error (nameError devuelve undefined si está bien).
  for (const key of Object.keys(errors) as QuoteField[]) if (!errors[key]) delete errors[key];
  if (Object.keys(errors).length) return { payload: null, errors };
  return {
    errors,
    payload: {
      firstName,
      lastName,
      company: company || null,
      email,
      country: input.country,
      phone: input.phone!,
      importsFromEcuador: input.importsFromEcuador!,
      message: message || null,
      productIds,
      ...(isContact ? { type: 'contact' as const } : {}),
      ...(input.website?.trim() ? { website: input.website.trim() } : {}),
    },
  };
}

/** El backend rechazó la solicitud porque algunos productos ya no están publicados. */
export class UnavailableProductsError extends DomainError {
  constructor(readonly productIds: string[]) {
    super('Some products are no longer available.', 'QUOTE_UNAVAILABLE_PRODUCTS');
  }
}
