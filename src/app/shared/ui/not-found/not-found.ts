import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ImgFallback } from '../img-fallback/img-fallback.directive';

/**
 * Página 404: rutas que no existen y productos que ya no están publicados.
 * Mientras se muestra, pide a los buscadores no indexarla (una SPA no puede responder 404 real).
 */
@Component({
  selector: 'app-not-found',
  host: { id: 'not-found', class: 'block' },
  imports: [RouterLink, ImgFallback],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="not-found-title"
      class="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 pb-16 pt-10 md:px-12 lg:flex-row lg:items-start lg:justify-between lg:pb-[130px] lg:pt-[67px] xl:pl-[126px] xl:pr-[80px]">
      <div class="lg:w-[455px] lg:shrink-0">
        <p id="not-found-code" aria-hidden="true" class="text-[96px] leading-[116px] text-brand md:text-[146px] md:leading-[177px] lg:ml-[15px] lg:mt-[21px]">404</p>
        <h1 id="not-found-title" class="mt-3 max-w-[384px] font-display text-[30px] leading-10 tracking-[-0.8px] text-ink md:text-4xl md:leading-[48px] lg:mt-[19px]">
          <span class="sr-only">Page not found. </span>Oops! not the flowers you were looking for.
        </h1>
        <p id="not-found-text" class="mt-3 max-w-[363px] text-base leading-6 text-ink lg:mt-2.5">The page you are looking for has been moved or doesn't exist.</p>
        <div class="mt-10 flex flex-col gap-[15px] sm:flex-row lg:mt-[51px]">
          <a id="not-found-home" routerLink="/"
            class="flex h-[45px] items-center justify-center border border-olive bg-olive text-[15px] leading-[22px] tracking-[-0.18px] text-white transition-colors hover:bg-[#949f22] sm:w-[220px]">Home</a>
          <a id="not-found-products" [routerLink]="catalogPath"
            class="flex h-[45px] items-center justify-center border border-black text-[15px] leading-[22px] tracking-[-0.18px] text-black transition-colors hover:border-brand hover:text-brand sm:w-[220px]">Our products</a>
        </div>
      </div>
      <div class="aspect-[707/472] w-full max-w-[707px] overflow-hidden rounded-[32px] bg-[#e8e8e8] md:rounded-[49px] lg:mt-0">
        <img appImgFallback id="not-found-image" src="images/not-found.jpg" alt="A bouquet of red roses" class="size-full object-cover" />
      </div>
    </section>
  `,
})
export class NotFound implements OnDestroy {
  private readonly meta = inject(Meta);
  /** Catálogo ("All Products"); mismo valor que CATALOG_PATH del módulo catalog. */
  protected readonly catalogPath = '/shop-all';

  constructor() {
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
  }

  ngOnDestroy(): void {
    this.meta.removeTag('name="robots"');
  }
}
