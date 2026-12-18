import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ImgSkeleton } from './img-skeleton.directive';

@Component({
  imports: [ImgSkeleton],
  template: `<div id="media"><img appImgSkeleton [src]="src()" alt="" /></div>`,
})
class Host {
  readonly src = signal('images/rosa.jpg');
}

describe('ImgSkeleton', () => {
  async function setup(complete = false) {
    // jsdom no descarga imágenes: `complete` se controla a mano.
    const spy = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(complete);
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const img = el.querySelector('img')!;
    const media = el.querySelector('#media')!;
    const render = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    return { fixture, img, media, render, spy };
  }

  afterEach(() => vi.restoreAllMocks());

  it('mientras la foto se descarga, el contenedor late y la foto está oculta', async () => {
    const { img, media } = await setup();
    expect(media.classList).toContain('img-skeleton');
    expect(img.hasAttribute('data-loading')).toBe(true);
  });

  it('al cargar la foto se quita el esqueleto', async () => {
    const { img, media, render } = await setup();
    img.dispatchEvent(new Event('load'));
    await render();
    expect(media.classList).not.toContain('img-skeleton');
    expect(img.hasAttribute('data-loading')).toBe(false);
  });

  it('si la foto falla deja de latir', async () => {
    const { img, media, render } = await setup();
    img.dispatchEvent(new Event('error'));
    await render();
    expect(media.classList).not.toContain('img-skeleton');
  });

  it('una foto que ya estaba en caché no muestra esqueleto', async () => {
    const { img, media } = await setup(true);
    expect(media.classList).not.toContain('img-skeleton');
    expect(img.hasAttribute('data-loading')).toBe(false);
  });

  it('al cambiar de foto (galería) vuelve el esqueleto hasta que carga la nueva', async () => {
    const { fixture, img, media, render } = await setup();
    img.dispatchEvent(new Event('load'));
    await render();
    expect(media.classList).not.toContain('img-skeleton');

    fixture.componentInstance.src.set('images/otra.jpg');
    await render();
    await new Promise((r) => setTimeout(r)); // MutationObserver
    await render();
    expect(media.classList).toContain('img-skeleton');

    img.dispatchEvent(new Event('load'));
    await render();
    expect(media.classList).not.toContain('img-skeleton');
  });
});
