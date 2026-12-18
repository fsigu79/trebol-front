import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { HeroSection } from '../../../domain/models/landing-content';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/** Tiempo de cada slide antes de pasar al siguiente. */
export const HERO_AUTOPLAY_MS = 7000;

/**
 * Hero de la home: carrusel de slides (se editan en el admin, Home › Hero).
 * Con un solo slide se ve como un hero normal, sin controles.
 * Rota solo cada 7 s; se pausa con el mouse encima, con el foco dentro, con la pestaña oculta
 * o si el usuario prefiere menos movimiento.
 */
@Component({
  selector: 'app-hero',
  host: {
    id: 'hero',
    class: 'block',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
    '(keydown.arrowleft)': 'previous()',
    '(keydown.arrowright)': 'next()',
  },
  imports: [MediaImg, ImgFallback, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="hero-section"
      class="relative isolate grid overflow-hidden bg-[#e9e6e4]"
      [attr.aria-roledescription]="many() ? 'carousel' : null"
      aria-label="Trebol Roses"
    >
      @for (slide of slides(); track $index; let i = $index) {
        @let key = 'hero-slide-' + (slide.title | slug);
        <div
          [id]="key"
          class="col-start-1 row-start-1 relative isolate transition-[opacity,visibility] duration-700 motion-reduce:transition-none"
          [class.opacity-0]="i !== current()"
          [class.invisible]="i !== current()"
          [attr.inert]="i !== current() ? '' : null"
          [attr.aria-hidden]="i !== current()"
          [attr.role]="many() ? 'group' : null"
          [attr.aria-roledescription]="many() ? 'slide' : null"
          [attr.aria-label]="many() ? i + 1 + ' of ' + slides().length : null"
        >
          <!-- La foto se muestra tal como se sube en el admin (sin espejar): el texto va a la derecha,
               así que conviene subirla con las flores a la izquierda -->
          <img
            [id]="key + '-image'"
            appMedia
            appImgFallback
            [src]="slide.image"
            sizes="100vw"
            [priority]="i === 0"
            alt=""
            class="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div [id]="key + '-overlay'" class="absolute inset-0 -z-10 bg-gradient-to-l from-white/45 via-white/10 to-transparent max-md:bg-white/35 md:from-white/20"></div>

          <div [id]="key + '-container'" class="mx-auto flex min-h-[420px] max-w-[1440px] items-center justify-end px-4 py-16 md:min-h-[510px] md:px-[100px]">
            <div [id]="key + '-content'" class="flex max-w-[510px] flex-col items-end gap-5 text-right text-black">
              <!-- Un solo h1 en la página: el del primer slide -->
              @if (i === 0) {
                <h1 [id]="key + '-title'" class="font-display text-[34px] leading-[1.05] tracking-[-0.8px] md:text-[45px] md:leading-[45px]">
                  {{ slide.title }}
                </h1>
              } @else {
                <h2 [id]="key + '-title'" class="font-display text-[34px] leading-[1.05] tracking-[-0.8px] md:text-[45px] md:leading-[45px]">
                  {{ slide.title }}
                </h2>
              }
              <p [id]="key + '-text'" class="text-base leading-6">{{ slide.text }}</p>
              <div [id]="key + '-actions'" class="flex flex-wrap justify-end gap-5">
                <a [id]="key + '-primary-cta'" [href]="slide.primaryCta.href" class="btn btn-primary h-[52px] font-normal">
                  {{ slide.primaryCta.label }}
                </a>
                <a [id]="key + '-secondary-cta'" [href]="slide.secondaryCta.href" class="btn btn-outline h-[52px] font-normal">
                  {{ slide.secondaryCta.label }}
                </a>
              </div>
            </div>
          </div>
        </div>
      }

      @if (many()) {
        <div id="hero-dots" class="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2">
          @for (slide of slides(); track $index; let i = $index) {
            <button
              [id]="'hero-dot-' + (i + 1)"
              type="button"
              (click)="goTo(i)"
              [attr.aria-label]="'Go to slide ' + (i + 1)"
              [attr.aria-current]="i === current() ? 'true' : null"
              class="relative h-2.5 rounded-full transition-all after:absolute after:-inset-x-1 after:-inset-y-3"
              [class]="i === current() ? 'w-6 bg-black' : 'w-2.5 bg-black/30 hover:bg-black/60'"
            ></button>
          }
        </div>
      }
    </section>
  `,
})
export class Hero {
  readonly slides = input.required<HeroSection[]>();

  protected readonly index = signal(0);
  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected readonly many = computed(() => this.slides().length > 1);
  /** Índice válido aunque cambie la cantidad de slides. */
  protected readonly current = computed(() => this.index() % Math.max(this.slides().length, 1));

  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduceMotion) this.startAutoplay();
    });
    destroyRef.onDestroy(() => clearInterval(this.timer));
  }

  next(): void {
    this.goTo(this.current() + 1);
  }

  previous(): void {
    this.goTo(this.current() - 1);
  }

  goTo(target: number): void {
    const total = this.slides().length;
    if (total < 2) return;
    this.index.set((target + total) % total);
    if (this.timer) this.startAutoplay(); // tras un cambio manual, el slide dura el tiempo completo
  }

  private startAutoplay(): void {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      const paused = this.hovered() || this.focused() || document.hidden;
      if (this.many() && !paused) this.index.set((this.current() + 1) % this.slides().length);
    }, HERO_AUTOPLAY_MS);
  }
}
