import { DestroyRef, Directive, ElementRef, afterRenderEffect, inject, signal } from '@angular/core';

/**
 * Esqueleto de una foto mientras se descarga: el contenedor late (clase `img-skeleton`) y la foto
 * aparece con un fundido al terminar de cargar. Si cambia la foto (p. ej. en la galería) vuelve a
 * mostrarse hasta que llega la nueva. Si falla, deja de latir (ImgFallback la oculta).
 *
 * Uso: `<div class="..."><img appImgSkeleton appImgFallback [src]="..." /></div>`
 */
@Directive({
  selector: 'img[appImgSkeleton]',
  host: {
    '[attr.data-loading]': "loading() ? '' : null",
    '(load)': 'loading.set(false)',
    '(error)': 'loading.set(false)',
  },
})
export class ImgSkeleton {
  private readonly img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
  protected readonly loading = signal(true);

  constructor() {
    // Ya en caché (o sin src): no hay nada que esperar.
    if (this.img.complete) this.loading.set(false);

    // Otra foto en el mismo <img>: el esqueleto vuelve hasta que cargue.
    const observer = new MutationObserver(() => this.loading.set(!this.img.complete));
    observer.observe(this.img, { attributes: true, attributeFilter: ['src', 'srcset'] });
    inject(DestroyRef).onDestroy(() => observer.disconnect());

    afterRenderEffect(() => {
      this.img.parentElement?.classList.toggle('img-skeleton', this.loading());
    });
  }
}
