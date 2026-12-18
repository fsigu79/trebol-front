import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { HowToBuySection } from '../../../domain/models/landing-content';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

@Component({
  selector: 'app-how-to-buy',
  host: { id: 'how-to-buy', class: 'block' },
  imports: [MediaImg, ImgFallback, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="how-to-buy-section" class="container-site py-16 lg:pt-[64px] lg:pb-[64px]">
      <div id="how-to-buy-card" class="grid items-center bg-blush xl:grid-cols-[556px_1fr]">
        <div id="how-to-buy-media" class="h-[300px] bg-placeholder md:h-[415px]">
          <img id="how-to-buy-image" appMedia appImgFallback [src]="data().image" sizes="(min-width: 1280px) 556px, 100vw" alt="" class="h-full w-full object-cover" />
        </div>

        <div id="how-to-buy-content" class="flex flex-col items-start px-6 py-10 text-left xl:items-end xl:text-right xl:pt-1.5 xl:pb-0 xl:pl-[37px] xl:pr-[46px]">
          <h2 id="how-to-buy-title" class="title-2 text-ink">{{ data().title }}</h2>
          <p id="how-to-buy-text" class="mt-[15px] max-w-[608px] text-base leading-6 text-ink">{{ data().text }}</p>

          <div id="how-to-buy-paths" class="mt-[37px] grid gap-6 sm:grid-cols-[264px_1fr] sm:gap-7">
            @for (path of data().paths; track $index) {
              @let key = 'how-to-buy-path-' + (path.title | slug);
              <div [id]="key">
                <h3 [id]="key + '-title'" class="font-roboto text-[22px] font-medium leading-7 text-brand">{{ path.title }}</h3>
                <p [id]="key + '-text'" class="text-base leading-6 text-ink">{{ path.text }}</p>
              </div>
            }
          </div>

          <a id="how-to-buy-cta" [href]="data().cta.href" class="btn btn-outline mt-[29px] w-full max-w-[344px]">{{ data().cta.label }}</a>
        </div>
      </div>
    </section>
  `,
})
export class HowToBuy {
  readonly data = input.required<HowToBuySection>();
}
