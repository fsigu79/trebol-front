import { computed, signal } from '@angular/core';
import { Country, DIAL_CODES, countryList, defaultCountry, toE164 } from '../domain/models/countries';
import { QuoteField, QuoteRequestInput } from '../domain/models/quote-request';

/** Países con su nombre en inglés (el sitio es en inglés), ordenados. Se calcula una vez. */
let countriesCache: Country[] | null = null;
export function siteCountries(): Country[] {
  return (countriesCache ??= countryList((code) => {
    try {
      return new Intl.DisplayNames(['en'], { type: 'region' }).of(code);
    } catch {
      return undefined;
    }
  }));
}

/** Datos del cliente que piden "Get Your Quote" y "Contact Us" (todo menos la lista de productos). */
export type CustomerInput = Omit<QuoteRequestInput, 'productIds' | 'type'>;

/**
 * Estado de los campos del cliente. Cada página crea el suyo (`new CustomerForm('quote')`) y lo pasa a
 * `<app-customer-fields>`; el prefijo arma los ids de los campos (`quote-first-name`, `contact-email`…).
 */
export class CustomerForm {
  readonly firstName = signal('');
  readonly lastName = signal('');
  readonly company = signal('');
  readonly email = signal('');
  readonly country = signal(defaultCountry(typeof navigator === 'undefined' ? [] : navigator.languages));
  /** País del prefijo telefónico: sigue al país elegido hasta que se cambie a mano. */
  readonly phoneCountry = signal(this.country());
  private phoneCountryTouched = false;
  readonly phone = signal('');
  readonly importsFromEcuador = signal<boolean | null>(null);
  readonly message = signal('');
  /** Trampa para bots: invisible para personas. */
  readonly website = signal('');

  readonly dialCode = computed(() => DIAL_CODES[this.phoneCountry()] ?? '1');

  constructor(readonly prefix: string) {}

  setCountry(code: string): void {
    this.country.set(code);
    if (!this.phoneCountryTouched) this.phoneCountry.set(code);
  }

  setPhoneCountry(code: string): void {
    this.phoneCountryTouched = true;
    this.phoneCountry.set(code);
  }

  /** Clic en Yes/No: elige, o quita la elección si ya estaba. */
  toggleImports(value: boolean): void {
    this.importsFromEcuador.set(this.importsFromEcuador() === value ? null : value);
  }

  toInput(): CustomerInput {
    return {
      firstName: this.firstName(),
      lastName: this.lastName(),
      company: this.company(),
      email: this.email(),
      country: this.country(),
      phone: toE164(this.dialCode(), this.phone()),
      importsFromEcuador: this.importsFromEcuador(),
      message: this.message(),
      website: this.website(),
    };
  }

  /** Id del elemento que recibe el foco cuando ese campo tiene error. */
  fieldId(field: Exclude<QuoteField, 'products'>): string {
    const ids: Record<Exclude<QuoteField, 'products'>, string> = {
      firstName: 'first-name',
      lastName: 'last-name',
      company: 'company',
      email: 'email',
      country: 'country',
      phone: 'phone',
      importsFromEcuador: 'imports-yes',
      message: 'message',
    };
    return `${this.prefix}-${ids[field]}`;
  }
}
