import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Oculta una <img> si el archivo no carga, dejando visible el color de fondo
 * del contenedor (evita el ícono de imagen rota mientras faltan los assets).
 */
@Directive({
  selector: 'img[appImgFallback]',
  host: { '(error)': 'hide()' },
})
export class ImgFallback {
  private readonly el = inject<ElementRef<HTMLImageElement>>(ElementRef);

  protected hide(): void {
    this.el.nativeElement.style.visibility = 'hidden';
  }
}
