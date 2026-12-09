import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { SITE } from '@core/config/site.config';

/**
 * Se usa en header y footer: el id lo define quien lo usa (id="header-logo")
 * y los elementos internos lo toman como prefijo (header-logo-image).
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center', '[attr.id]': 'id()' },
  template: `
    @if (!failed()) {
      <img
        [id]="id() + '-image'"
        [src]="src"
        [alt]="name"
        [style.height.px]="height()"
        class="w-auto"
        (error)="failed.set(true)"
      />
    } @else {
      <span
        [id]="id() + '-text'"
        class="whitespace-nowrap font-display italic text-brand"
        [style.font-size.px]="height() * 0.45"
      >{{ name }}</span>
    }
  `,
})
export class Logo {
  readonly id = input.required<string>();
  readonly height = input(64);
  protected readonly failed = signal(false);
  protected readonly src = SITE.logo;
  protected readonly name = SITE.name;
}
