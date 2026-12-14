import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { Country } from '../../../domain/models/countries';

/**
 * Selector de país con búsqueda. `mode="country"` muestra el nombre (campo Country);
 * `mode="dial"` solo la bandera (prefijo del teléfono) y en la lista el código (+593).
 * Teclado: flechas, Enter, Escape; escribir filtra.
 */
@Component({
  selector: 'app-country-select',
  host: {
    class: 'relative block',
    '(document:click)': 'closeOnOutsideClick($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './country-select.html',
})
export class CountrySelect {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly countries = input.required<Country[]>();
  readonly value = model.required<string>();
  readonly mode = input<'country' | 'dial'>('country');
  /** Id del botón (para el <label for>). */
  readonly buttonId = input.required<string>();
  readonly invalid = input(false);
  readonly describedBy = input<string | null>(null);

  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly active = signal(0);

  private readonly search = viewChild<ElementRef<HTMLInputElement>>('search');
  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');

  protected readonly selected = computed(() => this.countries().find((c) => c.code === this.value()) ?? null);
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase().replace(/^\+/, '');
    if (!q) return this.countries();
    return this.countries().filter(
      (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q || c.dialCode.startsWith(q),
    );
  });
  protected readonly listId = computed(() => `${this.buttonId()}-list`);

  protected toggle(): void {
    if (this.open()) return this.close(false);
    this.query.set('');
    this.open.set(true);
    const index = this.filtered().findIndex((c) => c.code === this.value());
    this.active.set(Math.max(0, index));
    setTimeout(() => {
      this.search()?.nativeElement.focus();
      this.scrollToActive();
    });
  }

  protected choose(country: Country): void {
    this.value.set(country.code);
    this.close(true);
  }

  protected onSearch(text: string): void {
    this.query.set(text);
    this.active.set(0);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const list = this.filtered();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      this.active.update((i) => Math.min(list.length - 1, Math.max(0, i + step)));
      this.scrollToActive();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const country = list[this.active()];
      if (country) this.choose(country);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.close(true);
    } else if (event.key === 'Tab') {
      this.close(false);
    }
  }

  protected closeOnOutsideClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.close(false);
  }

  protected optionId(code: string): string {
    return `${this.buttonId()}-option-${code}`;
  }

  private close(focusButton: boolean): void {
    this.open.set(false);
    if (focusButton) this.button().nativeElement.focus();
  }

  private scrollToActive(): void {
    setTimeout(() => {
      const code = this.filtered()[this.active()]?.code;
      if (code) this.list()?.nativeElement.querySelector(`#${this.optionId(code)}`)?.scrollIntoView({ block: 'nearest' });
    });
  }
}
