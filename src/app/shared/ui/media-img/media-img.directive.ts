import { Directive, ElementRef, booleanAttribute, computed, inject, input, signal } from '@angular/core';

/** Widths the backend serves as resized WebP copies of an uploaded image (`/media/<key>?w=`). */
export const MEDIA_WIDTHS = [320, 480, 640, 960, 1280, 1600, 1920, 2560] as const;

const RESIZABLE = /\/media\/[^?#]+\.(?:jpe?g|png|webp|avif|tiff?)$/i;

/**
 * `srcset` with the resized copies of an uploaded image, or null when the URL isn't one the backend
 * can resize (static assets, SVG, external images, URLs that already carry a query).
 */
export function mediaSrcset(url: string | null | undefined): string | null {
  if (!url || !RESIZABLE.test(url)) return null;
  return MEDIA_WIDTHS.map((w) => `${url}?w=${w} ${w}w`).join(', ');
}

/**
 * Loads an image at the size it is shown and when it is about to be seen.
 *
 * - Uploaded images (`/media/...`) get a `srcset` of resized WebP copies; `sizes` tells the browser
 *   how wide the image is rendered, so a phone downloads a few hundred KB instead of the original.
 * - Below the fold it loads lazily; `priority` (the first image on screen: banner, hero) loads it
 *   eagerly and with high fetch priority.
 * - If a resized copy fails, it falls back to the original once.
 *
 * Usage: `<img appMedia [src]="url" sizes="(min-width: 1024px) 410px, 100vw" appImgSkeleton appImgFallback />`
 */
@Directive({
  selector: 'img[appMedia]',
  host: {
    // loading goes before src, so the browser knows it's lazy when it starts the request.
    '[attr.loading]': "priority() ? 'eager' : 'lazy'",
    '[attr.fetchpriority]': "priority() ? 'high' : null",
    decoding: 'async',
    '[attr.sizes]': 'srcset() ? sizes() : null',
    '[attr.srcset]': 'srcset()',
    '[attr.src]': 'src() || null',
    '(error)': 'onError()',
    '(load)': 'onLoad()',
  },
})
export class MediaImg {
  private readonly img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;

  readonly src = input<string | null | undefined>();
  /** Rendered width of the image, as in the `sizes` attribute. */
  readonly sizes = input('100vw');
  /** The image is visible when the page opens: load it right away. */
  readonly priority = input(false, { transform: booleanAttribute });

  /** URL whose resized copies failed: it is shown from the original. */
  private readonly failed = signal<string | null>(null);

  protected readonly srcset = computed(() => {
    const src = this.src();
    return this.failed() === src ? null : mediaSrcset(src);
  });

  protected onError(): void {
    const src = this.src();
    if (src && this.srcset()) this.failed.set(src);
  }

  protected onLoad(): void {
    // ImgFallback hid the image when the copy failed; the original did load.
    if (this.failed() === this.src()) this.img.style.visibility = '';
  }
}
