import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { OriginSection } from '../../../domain/models/landing-content';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

@Component({
  selector: 'app-origin',
  host: { id: 'origin', class: 'block' },
  imports: [MediaImg, ImgFallback],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="origin-section" class="container-site pb-16 lg:pb-[64px]">
      <div id="origin-card" class="grid items-center bg-blush lg:grid-cols-[1fr_554px]">
        <div id="origin-content" class="px-6 py-12 md:px-[58px] lg:py-0">
          <p id="origin-eyebrow" class="text-[15px] uppercase leading-[22px] tracking-[-0.18px] text-ink">{{ data().eyebrow }}</p>
          <h2 id="origin-title" class="title-2 mt-6 text-ink">{{ data().title }}</h2>
          <p id="origin-text" class="mt-5 max-w-[544px] text-base leading-6 text-ink">{{ data().text }}</p>
          <a id="origin-cta" [href]="data().cta.href" class="btn btn-outline mt-10 w-full max-w-[297px]">{{ data().cta.label }}</a>
        </div>
        <div id="origin-media" class="h-[300px] bg-placeholder md:h-[420px]">
          <img id="origin-image" appMedia appImgFallback [src]="data().image" sizes="(min-width: 1024px) 554px, 100vw" alt="" class="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  `,
})
export class Origin {
  readonly data = input.required<OriginSection>();
}
