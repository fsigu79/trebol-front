import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { QUOTE_LIMITS, QuoteErrors } from '../../../domain/models/quote-request';
import { CustomerForm, siteCountries } from '../../customer-form';
import { CountrySelect } from '../country-select/country-select';

/**
 * Nombre, apellido, empresa, email, país, teléfono y "¿ya importa de Ecuador?", más la trampa para bots.
 * Lo usan "Get Your Quote" y "Contact Us"; el mensaje y el botón quedan en cada página.
 * `edited` avisa cada cambio, para que la página vuelva a validar.
 */
@Component({
  selector: 'app-customer-fields',
  host: { class: 'block' },
  imports: [CountrySelect],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-fields.html',
})
export class CustomerFields {
  readonly form = input.required<CustomerForm>();
  readonly errors = input<QuoteErrors>({});
  /** Espacio entre la fila de país/teléfono y la pregunta de Ecuador (difiere entre diseños). */
  readonly importsSpacing = input('mt-[26px]');
  readonly edited = output<void>();

  protected readonly limits = QUOTE_LIMITS;
  protected readonly countries = siteCountries();
  protected readonly importOptions = [
    { value: true, label: 'Yes', key: 'yes' },
    { value: false, label: 'No', key: 'no' },
  ];

  protected set(field: 'firstName' | 'lastName' | 'company' | 'email' | 'phone' | 'website', event: Event): void {
    this.form()[field].set((event.target as HTMLInputElement).value);
    this.edited.emit();
  }

  protected setCountry(code: string): void {
    this.form().setCountry(code);
    this.edited.emit();
  }

  protected setPhoneCountry(code: string): void {
    this.form().setPhoneCountry(code);
    this.edited.emit();
  }

  protected toggleImports(value: boolean): void {
    this.form().toggleImports(value);
    this.edited.emit();
  }
}
