import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ImgFallback } from '../img-fallback/img-fallback.directive';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/**
 * Banner de las páginas internas (Contact Us, Our Farm…): foto con capa oscura, título y bajada.
 * El id lo pone quien lo usa (`<app-page-banner id="farm-banner">`) y sus hijos lo toman como prefijo.
 */
@Component({
  selector: 'app-page-banner',
  host: { class: 'block' },
  imports: [MediaImg, ImgFallback],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section [attr.aria-labelledby]="prefix() + '-title'" class="relative isolate flex h-[220px] items-center justify-center overflow-hidden bg-[#3a3a3a] md:h-[289px]">
      <img appMedia priority appImgFallback [id]="prefix() + '-image'" [src]="image()" sizes="100vw" alt="" class="absolute inset-0 -z-10 size-full object-cover" />
      <div aria-hidden="true" class="absolute inset-0 -z-10 bg-[#1e1e1e]/55"></div>
      <div class="px-4 text-center text-white md:-translate-y-1">
        <h1 [id]="prefix() + '-title'" class="font-display text-[36px] leading-[36px] md:text-[46px] md:leading-[46px]">{{ title() }}</h1>
        <p [id]="prefix() + '-subtitle'" class="mx-auto mt-3 max-w-[608px] text-[15px] leading-[22px] tracking-[-0.18px] md:mt-0.5">{{ subtitle() }}</p>
      </div>
    </section>
  `,
})
export class PageBanner {
  /** Prefijo de los ids internos (el id del host). */
  readonly prefix = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly image = input.required<string>();
}
