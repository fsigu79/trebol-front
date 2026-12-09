import { TestBed } from '@angular/core/testing';
import { HeroSection } from '../../../domain/models/landing-content';
import { HERO_AUTOPLAY_MS, Hero } from './hero';

const slide = (title: string): HeroSection => ({
  title,
  text: `Texto ${title}`,
  image: `images/${title}.jpg`,
  primaryCta: { label: `Ver ${title}`, href: '#product-lines' },
  secondaryCta: { label: 'Cotizar', href: '#closing' },
});

describe('Hero (carrusel)', () => {
  afterEach(() => vi.useRealTimers());

  async function setup(slides: HeroSection[]) {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(Hero);
    fixture.componentRef.setInput('slides', slides);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const visible = () =>
      [...el.querySelectorAll<HTMLElement>('[id^="hero-slide-"][aria-hidden="false"]')].map(
        (s) => s.querySelector('h1, h2')!.textContent!.trim(),
      );
    const render = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    return { el, visible, render, fixture };
  }

  it('con un slide se ve como un hero normal, sin controles', async () => {
    const { el, visible } = await setup([slide('Uno')]);
    expect(visible()).toEqual(['Uno']);
    expect(el.querySelector('h1')!.textContent).toContain('Uno');
    expect(el.querySelector('[id="hero-dots"]')).toBeNull();
    expect(el.querySelector('[id="hero-section"]')!.getAttribute('aria-roledescription')).toBeNull();
  });

  it('con varios muestra uno a la vez, con un solo h1 y puntos', async () => {
    const { el, visible } = await setup([slide('Uno'), slide('Dos'), slide('Tres')]);
    expect(visible()).toEqual(['Uno']);
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    expect(el.querySelectorAll('[id="hero-dots"] button')).toHaveLength(3);
    // Los ocultos no reciben foco ni clics
    expect(el.querySelector('[id="hero-slide-dos"]')!.hasAttribute('inert')).toBe(true);
    expect(el.querySelector<HTMLAnchorElement>('[id="hero-slide-dos-primary-cta"]')!.getAttribute('href')).toBe('#product-lines');
  });

  it('solo tiene puntos (sin flechas) y cada punto lleva a su slide', async () => {
    const { el, visible, render } = await setup([slide('Uno'), slide('Dos'), slide('Tres')]);
    expect(el.querySelector('[id="hero-prev"]')).toBeNull();
    expect(el.querySelector('[id="hero-next"]')).toBeNull();

    el.querySelector<HTMLButtonElement>('[id="hero-dot-3"]')!.click();
    await render();
    expect(visible()).toEqual(['Tres']);
    expect(el.querySelector('[id="hero-dot-3"]')!.getAttribute('aria-current')).toBe('true');

    el.querySelector<HTMLButtonElement>('[id="hero-dot-1"]')!.click();
    await render();
    expect(visible()).toEqual(['Uno']);
  });

  it('avanza solo y se pausa con el mouse encima', async () => {
    const { el, visible, render } = await setup([slide('Uno'), slide('Dos')]);
    vi.advanceTimersByTime(HERO_AUTOPLAY_MS);
    await render();
    expect(visible()).toEqual(['Dos']);

    el.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(HERO_AUTOPLAY_MS * 2);
    await render();
    expect(visible()).toEqual(['Dos']);

    el.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(HERO_AUTOPLAY_MS);
    await render();
    expect(visible()).toEqual(['Uno']);
  });
});
