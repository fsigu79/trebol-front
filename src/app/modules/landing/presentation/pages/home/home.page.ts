import { ChangeDetectionStrategy, Component, afterRenderEffect, inject, resource } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetLandingContentUseCase } from '../../../application/use-cases/get-landing-content.use-case';
import { BestSellers } from '../../components/best-sellers/best-sellers';
import { Certifications } from '../../components/certifications/certifications';
import { Closing } from '../../components/closing/closing';
import { Hero } from '../../components/hero/hero';
import { HomeSkeleton } from '../../components/home-skeleton/home-skeleton';
import { HowToBuy } from '../../components/how-to-buy/how-to-buy';
import { Origin } from '../../components/origin/origin';
import { ProductLines } from '../../components/product-lines/product-lines';
import { ValuePropositions } from '../../components/value-propositions/value-propositions';

@Component({
  selector: 'app-home-page',
  host: { id: 'home-page', class: 'block' },
  imports: [HomeSkeleton, Hero, ValuePropositions, ProductLines, BestSellers, Origin, Certifications, HowToBuy, Closing],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (content.value(); as c) {
      <app-hero [slides]="c.heroSlides" />
      <app-value-propositions [items]="c.valuePropositions" />
      <app-product-lines [data]="c.productLines" />
      <app-best-sellers [data]="c.bestSellers" />
      <app-origin [data]="c.origin" />
      <app-certifications [data]="c.certifications" />
      <app-how-to-buy [data]="c.howToBuy" />
      <app-closing [data]="c.closing" />
    } @else if (content.error()) {
      <p id="home-page-error" class="py-32 text-center text-muted">We couldn't load this page. Please try again later.</p>
    } @else {
      <app-home-skeleton />
    }
  `,
})
export class HomePage {
  private readonly getLandingContent = inject(GetLandingContentUseCase);

  protected readonly content = resource({
    loader: () => this.getLandingContent.execute(),
  });

  constructor() {
    // Al llegar con un ancla (p. ej. /#product-lines desde el submenú "Products") la sección aún no existe
    // cuando el router intenta hacer scroll: se hace una vez, apenas se pinta el contenido.
    // Se lee del router (no de location.hash): al llegar desde otra página la URL del navegador aún no cambió.
    const fragment = inject(ActivatedRoute).snapshot.fragment;
    let pending = !!fragment;
    afterRenderEffect(() => {
      if (!pending || !this.content.value()) return;
      pending = false;
      document.getElementById(fragment!)?.scrollIntoView();
    });
  }
}
