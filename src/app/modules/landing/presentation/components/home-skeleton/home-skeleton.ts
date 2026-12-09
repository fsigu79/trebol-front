import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Esqueleto de la home mientras llega el contenido del admin.
 * Replica contenedores, columnas y altos de cada sección para que la página no salte al cargar.
 * Con "reducir movimiento" no parpadea.
 */
@Component({
  selector: 'app-home-skeleton',
  host: { id: 'home-skeleton', class: 'block', role: 'status', 'aria-busy': 'true', 'aria-label': 'Loading page' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Cada barra de texto mide lo mismo que una línea real (24px); las "max-md/md:hidden" igualan los saltos de línea del celular -->
    <div aria-hidden="true">
      <section id="home-skeleton-hero" class="bg-[#e9e6e4]">
        <div class="mx-auto flex min-h-[420px] max-w-[1440px] items-center justify-end px-4 py-16 md:min-h-[510px] md:px-[100px]">
          <div class="flex w-full max-w-[510px] flex-col items-end gap-5">
            <div class="flex w-full flex-col items-end gap-2">
              <span class="skeleton h-[30px] w-4/5 bg-[#d9d5d2] md:h-10"></span>
              <span class="skeleton h-[30px] w-3/5 bg-[#d9d5d2] md:h-10"></span>
            </div>
            <div class="flex w-full flex-col items-end">
              <span class="skeleton my-1 h-4 w-full bg-[#d9d5d2]"></span>
              <span class="skeleton my-1 h-4 w-2/3 bg-[#d9d5d2]"></span>
            </div>
            <div class="flex gap-5">
              <span class="skeleton h-[52px] w-[150px] bg-[#d9d5d2] md:w-[165px]"></span>
              <span class="skeleton h-[52px] w-[150px] bg-[#d9d5d2] md:w-[162px]"></span>
            </div>
          </div>
        </div>
      </section>

      <section id="home-skeleton-values" class="border-b border-divider bg-[#fbfbfb]">
        <ul class="mx-auto grid max-w-[1440px] gap-y-8 px-4 py-10 sm:grid-cols-2 md:px-[100px] lg:grid-cols-4 lg:py-[55px] xl:pt-[58px]">
          @for (i of four; track i) {
            <li class="flex items-center gap-[21px] px-5">
              <span class="skeleton size-[45px] shrink-0 rounded-full"></span>
              <div class="flex flex-1 flex-col gap-2.5">
                <div class="flex flex-col">
                  <span class="skeleton my-1 h-4 w-3/4"></span>
                  <!-- Hasta 1400px las columnas son angostas: título en 2 líneas y texto en 3 o más -->
                  <span class="skeleton my-1 hidden h-4 w-1/2 sm:max-[1399px]:block"></span>
                </div>
                <div class="flex flex-col"><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-2/3"></span><span class="skeleton my-1 hidden h-4 w-1/3 sm:max-[1399px]:block"></span><span class="skeleton my-1 hidden h-4 w-1/4 lg:max-[1399px]:block"></span><span class="skeleton my-1 hidden h-4 w-1/5 lg:block xl:hidden"></span></div>
              </div>
            </li>
          }
        </ul>
      </section>

      <section id="home-skeleton-product-lines" class="container-site py-16 lg:py-[62px]">
        <div class="mx-auto flex max-w-[664px] flex-col items-center gap-3">
          <span class="skeleton my-0.5 h-7 w-3/4 max-w-[420px] md:my-0 md:h-9"></span>
          <div class="flex w-full flex-col items-center"><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-1/2"></span><span class="skeleton my-1 h-4 w-1/3 sm:hidden"></span></div>
        </div>
        <div class="mt-[43px] grid gap-8 md:grid-cols-3">
          <span class="skeleton h-[320px] rounded-[14px] md:h-[513px]"></span>
          <div class="flex flex-col gap-[33px]">
            <span class="skeleton h-[240px] rounded-[14px]"></span>
            <span class="skeleton h-[240px] rounded-[14px]"></span>
          </div>
          <span class="skeleton h-[320px] rounded-[14px] md:h-[513px]"></span>
        </div>
      </section>

      <section id="home-skeleton-best-sellers" class="container-site pb-16 lg:pb-[62px]">
        <div class="flex items-center justify-between">
          <span class="skeleton h-[30px] w-44 md:w-52"></span>
          <span class="skeleton h-5 w-28"></span>
        </div>
        <div class="mt-10 grid auto-cols-[75%] grid-flow-col gap-6 overflow-hidden sm:auto-cols-[calc((100%-24px)/2)] lg:auto-cols-[calc((100%-180px)/4)] lg:gap-[60px]">
          @for (i of four; track i) {
            <div class="overflow-hidden rounded border border-line">
              <span class="skeleton h-[302px] rounded-none"></span>
              <div class="flex h-[61px] items-center justify-center"><span class="skeleton h-4 w-1/2"></span></div>
            </div>
          }
        </div>
      </section>

      <section id="home-skeleton-origin" class="container-site pb-16 lg:pb-[64px]">
        <div class="grid items-center bg-blush lg:grid-cols-[1fr_554px]">
          <div class="flex flex-col px-6 py-12 md:px-[58px] lg:py-0">
            <span class="skeleton my-[3px] h-4 w-28"></span>
            <div class="mt-6 flex flex-col">
              <span class="skeleton my-1.5 h-6 w-4/5 md:my-1.5 md:h-9"></span>
              <span class="skeleton my-1.5 h-6 w-1/2 md:hidden"></span>
            </div>
            <div class="mt-5 flex flex-col"><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-11/12"></span><span class="skeleton my-1 h-4 w-2/3"></span><span class="skeleton my-1 h-4 w-full md:hidden"></span><span class="skeleton my-1 h-4 w-1/2 md:hidden"></span></div>
            <span class="skeleton mt-10 h-[54px] w-full max-w-[297px]"></span>
          </div>
          <span class="skeleton h-[300px] rounded-none md:h-[420px]"></span>
        </div>
      </section>

      <section id="home-skeleton-certifications" class="bg-[#666666]">
        <div class="mx-auto grid min-h-[661px] max-w-[1440px] items-center gap-12 px-4 py-20 md:px-12 lg:grid-cols-[456px_1fr] lg:gap-[26px] lg:px-[113px] lg:pr-[112px]">
          <div class="flex flex-col lg:mt-[15px]">
            <span class="skeleton my-1 h-6 w-full bg-white/20 md:h-8"></span>
            <span class="skeleton my-1 h-6 w-1/2 bg-white/20 md:h-8"></span>
            <span class="skeleton mt-6 h-[54px] w-full max-w-[297px] bg-white/20 lg:mt-[26px] lg:h-[52px]"></span>
          </div>
          <div class="flex flex-col lg:pt-[40px]">
            <div class="flex flex-col"><span class="skeleton my-1 h-4 w-full bg-white/20"></span><span class="skeleton my-1 h-4 w-11/12 bg-white/20"></span><span class="skeleton my-1 h-4 w-1/3 bg-white/20"></span><span class="skeleton my-1 h-4 w-full bg-white/20 md:hidden"></span><span class="skeleton my-1 h-4 w-1/2 bg-white/20 md:hidden"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-11/12 bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-4/5 bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-1/2 bg-white/20 lg:block xl:hidden"></span></div>
            <div class="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-[51px]">
              @for (i of two; track i) {
                <div class="flex flex-col">
                  <span class="skeleton my-1.5 h-6 w-3/5 bg-white/20 md:h-9"></span>
                  <div class="mt-5 flex flex-col"><span class="skeleton my-1 h-4 w-full bg-white/20"></span><span class="skeleton my-1 h-4 w-full bg-white/20"></span><span class="skeleton my-1 h-4 w-11/12 bg-white/20"></span><span class="skeleton my-1 h-4 w-full bg-white/20"></span><span class="skeleton my-1 h-4 w-1/2 bg-white/20"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-11/12 bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-4/5 bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-1/3 bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-full bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-4/5 bg-white/20 lg:block xl:hidden"></span><span class="skeleton my-1 hidden h-4 w-1/4 bg-white/20 lg:block xl:hidden"></span></div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <section id="home-skeleton-how-to-buy" class="container-site py-16 lg:py-[64px]">
        <div class="grid items-center bg-blush xl:grid-cols-[556px_1fr]">
          <span class="skeleton h-[300px] rounded-none md:h-[415px]"></span>
          <div class="flex flex-col items-start px-6 py-10 xl:items-end xl:pt-1.5 xl:pb-0 xl:pl-[37px] xl:pr-[46px]">
            <div class="flex w-full flex-col items-start xl:items-end">
              <span class="skeleton my-1.5 h-6 w-4/5 max-w-[460px] md:h-9"></span>
              <span class="skeleton my-1.5 h-6 w-1/3 md:hidden"></span>
            </div>
            <div class="mt-[15px] flex w-full flex-col items-start xl:items-end"><span class="skeleton my-1 h-4 w-full max-w-[580px]"></span><span class="skeleton my-1 h-4 w-1/2"></span><span class="skeleton my-1 h-4 w-full md:hidden"></span><span class="skeleton my-1 h-4 w-1/4 md:hidden"></span></div>
            <div class="mt-[37px] grid w-full gap-6 sm:grid-cols-2 sm:gap-7">
              <div class="flex flex-col">
                <span class="skeleton my-1 h-5 w-4/5"></span>
                <div class="flex flex-col"><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-2/3"></span></div>
              </div>
              <div class="flex flex-col">
                <span class="skeleton my-1 h-5 w-3/5"></span>
                <div class="flex flex-col"><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-11/12"></span><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-1/3"></span></div>
              </div>
            </div>
            <span class="skeleton mt-[29px] h-[54px] w-full max-w-[344px]"></span>
          </div>
        </div>
      </section>

      <section id="home-skeleton-closing" class="container-site pb-16">
        <div class="flex flex-col gap-10 rounded border border-line bg-[#f7f7f7] px-6 py-12 lg:px-11 lg:py-[52px] xl:flex-row xl:items-center xl:justify-between">
          <div class="flex w-full max-w-[521px] flex-col gap-3.5">
            <div class="flex flex-col">
              <span class="skeleton my-0.5 h-7 w-4/5 md:my-0 md:h-9"></span>
              <span class="skeleton my-0.5 h-7 w-1/3 md:hidden"></span>
            </div>
            <div class="flex flex-col"><span class="skeleton my-1 h-4 w-full"></span><span class="skeleton my-1 h-4 w-2/3"></span><span class="skeleton my-1 h-4 w-1/2 md:hidden"></span></div>
            <span class="skeleton mt-4 mb-1 h-4 w-1/3"></span>
          </div>
          <div class="flex flex-col gap-4 sm:flex-row sm:gap-6 xl:gap-[42px] xl:pr-[25px]">
            <span class="skeleton h-[54px] sm:w-[233px]"></span>
            <span class="skeleton h-[54px] sm:w-[233px]"></span>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class HomeSkeleton {
  protected readonly two = [1, 2];
  protected readonly four = [1, 2, 3, 4];
}
