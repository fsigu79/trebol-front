import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Esqueleto genérico mientras se descarga el código de la primera página (todas las páginas se
 * cargan bajo demanda). Ocupa el espacio entre el header y el footer para que no queden pegados;
 * cada página muestra luego su propio esqueleto hasta que llegan sus datos.
 */
@Component({
  selector: 'app-page-skeleton',
  host: { id: 'page-skeleton', class: 'block', role: 'status', 'aria-busy': 'true', 'aria-label': 'Loading page' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div aria-hidden="true">
      <span class="skeleton h-[260px] rounded-none bg-[#e9e6e4] md:h-[420px]"></span>
      <div class="container-site py-16">
        <span class="skeleton h-8 w-2/3 max-w-[420px] md:h-9"></span>
        <div class="mt-5 flex max-w-[640px] flex-col">
          <span class="skeleton my-1 h-4 w-full"></span>
          <span class="skeleton my-1 h-4 w-11/12"></span>
          <span class="skeleton my-1 h-4 w-1/2"></span>
        </div>
        <div class="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          @for (i of four; track i) {
            <span class="skeleton aspect-[217/249] rounded"></span>
          }
        </div>
      </div>
    </div>
  `,
})
export class PageSkeleton {
  protected readonly four = [1, 2, 3, 4];
}
