import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ImgFallback } from '../img-fallback/img-fallback.directive';
import { MediaImg, mediaSrcset } from './media-img.directive';

const UPLOADED = 'https://example.com/media/site/faq/banner.jpg';

@Component({
  imports: [MediaImg, ImgFallback],
  template: `<img appMedia appImgFallback [src]="src()" sizes="410px" [priority]="priority()" alt="" />`,
})
class Host {
  readonly src = signal<string | null>(UPLOADED);
  readonly priority = signal(false);
}

describe('mediaSrcset', () => {
  it('lists the resized copies of an uploaded image', () => {
    expect(mediaSrcset(UPLOADED)).toBe(
      [320, 480, 640, 960, 1280, 1600, 1920, 2560].map((w) => `${UPLOADED}?w=${w} ${w}w`).join(', '),
    );
    expect(mediaSrcset('http://localhost:3000/media/catalog/p/x.PNG')).toContain('x.PNG?w=320 320w');
  });

  it('leaves alone what the backend cannot resize', () => {
    expect(mediaSrcset('images/catalog-banner.jpg')).toBeNull();
    expect(mediaSrcset('https://example.com/media/logo.svg')).toBeNull();
    expect(mediaSrcset('https://i.ytimg.com/vi/abc/hqdefault.jpg')).toBeNull();
    expect(mediaSrcset(`${UPLOADED}?w=320`)).toBeNull();
    expect(mediaSrcset(null)).toBeNull();
  });
});

describe('MediaImg', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    const render = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    await render();
    const img = (fixture.nativeElement as HTMLElement).querySelector('img')!;
    return { host: fixture.componentInstance, img, render };
  }

  it('loads lazily with srcset and sizes, keeping the original as src', async () => {
    const { img } = await setup();
    expect(img.getAttribute('src')).toBe(UPLOADED);
    expect(img.getAttribute('srcset')).toBe(mediaSrcset(UPLOADED));
    expect(img.getAttribute('sizes')).toBe('410px');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('decoding')).toBe('async');
    expect(img.hasAttribute('fetchpriority')).toBe(false);
  });

  it('a priority image loads eagerly with high fetch priority', async () => {
    const { host, img, render } = await setup();
    host.priority.set(true);
    await render();
    expect(img.getAttribute('loading')).toBe('eager');
    expect(img.getAttribute('fetchpriority')).toBe('high');
  });

  it('static images get no srcset', async () => {
    const { host, img, render } = await setup();
    host.src.set('images/quote/success.jpg');
    await render();
    expect(img.getAttribute('src')).toBe('images/quote/success.jpg');
    expect(img.hasAttribute('srcset')).toBe(false);
    expect(img.hasAttribute('sizes')).toBe(false);
  });

  it('if a resized copy fails, shows the original and unhides it when it loads', async () => {
    const { host, img, render } = await setup();
    img.dispatchEvent(new Event('error'));
    await render();
    expect(img.hasAttribute('srcset')).toBe(false);
    expect(img.getAttribute('src')).toBe(UPLOADED);
    expect(img.style.visibility).toBe('hidden');

    img.dispatchEvent(new Event('load'));
    expect(img.style.visibility).toBe('');

    // A new image tries its copies again.
    host.src.set('https://example.com/media/site/faq/other.jpg');
    await render();
    expect(img.getAttribute('srcset')).toContain('other.jpg?w=320');
  });

  it('if the original fails too, it stays hidden', async () => {
    const { img, render } = await setup();
    img.dispatchEvent(new Event('error'));
    await render();
    img.dispatchEvent(new Event('error'));
    await render();
    expect(img.style.visibility).toBe('hidden');
  });
});
