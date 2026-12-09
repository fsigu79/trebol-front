import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { ValueProposition } from '../../../domain/models/landing-content';

@Component({
  selector: 'app-value-propositions',
  host: { id: 'value-propositions', class: 'block' },
  imports: [SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="value-propositions-section" aria-label="Why Trebol Roses" class="border-b border-divider bg-[#fbfbfb]">
      <ul
        id="value-propositions-list"
        class="mx-auto grid max-w-[1440px] gap-y-8 px-4 py-10 sm:grid-cols-2 md:px-[100px] lg:grid-cols-4 lg:py-[55px] min-[1400px]:flex min-[1400px]:justify-between xl:pt-[58px]"
      >
        <!-- Desde 1400px, como en el diseño: cada bloque mide lo que su texto y el espacio sobrante se reparte entre bloques y separadores -->
        @for (item of items(); track item.title; let first = $first) {
          @let key = 'value-propositions-item-' + (item.title | slug);
          @if (!first) {
            <li [id]="key + '-divider'" aria-hidden="true" class="hidden w-px self-stretch bg-divider min-[1400px]:block"></li>
          }
          <li [id]="key" class="flex items-center gap-[21px] px-5 border-divider lg:max-[1399px]:border-l lg:max-[1399px]:first:border-l-0 min-[1400px]:gap-[14px] min-[1400px]:px-0">
            <i [id]="key + '-icon'" class="ph text-[45px] text-[#241c2c]" [class]="'ph-' + item.icon" aria-hidden="true"></i>
            <div [id]="key + '-content'" class="flex flex-col gap-2.5 min-[1400px]:max-w-[200px]">
              <h2 [id]="key + '-title'" class="text-base font-semibold leading-6 text-black">{{ item.title }}</h2>
              <p [id]="key + '-text'" class="text-sm leading-6 text-black">{{ item.text }}</p>
            </div>
          </li>
        }
      </ul>
    </section>
  `,
})
export class ValuePropositions {
  readonly items = input.required<ValueProposition[]>();
}
