import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ClosingSection } from '../../../domain/models/landing-content';

@Component({
  selector: 'app-closing',
  host: { id: 'closing', class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="closing-section" class="container-site pb-16">
      <div
        id="closing-card"
        class="flex flex-col gap-10 rounded border border-line bg-[#f7f7f7] px-6 py-12 lg:px-11 lg:py-[52px] xl:flex-row xl:items-center xl:justify-between"
      >
        <div id="closing-content" class="flex max-w-[521px] flex-col gap-3.5 xl:min-w-0 xl:flex-1">
          <h2 id="closing-title" class="heading-1 text-ink">{{ data().title }}</h2>
          <p id="closing-text" class="text-base leading-6 text-muted">{{ data().text }}</p>
          <p id="closing-faq" class="mt-3 text-base leading-6 text-muted">
            Have questions? Read our
            <a id="closing-faq-link" [href]="data().faq.href" class="underline hover:text-brand">{{ data().faq.label }}</a>
          </p>
        </div>

        <div id="closing-actions" class="flex flex-col gap-4 sm:flex-row sm:gap-6 xl:shrink-0 xl:gap-[42px] xl:pr-[25px]">
          <a id="closing-primary-cta" [href]="data().primaryCta.href" class="btn btn-primary sm:w-[233px]">
            {{ data().primaryCta.label }}
          </a>
          <a id="closing-secondary-cta" [href]="data().secondaryCta.href" class="btn btn-outline sm:w-[233px]">
            {{ data().secondaryCta.label }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class Closing {
  readonly data = input.required<ClosingSection>();
}
