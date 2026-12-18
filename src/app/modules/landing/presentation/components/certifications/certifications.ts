import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { CertificationsSection } from '../../../domain/models/landing-content';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

@Component({
  selector: 'app-certifications',
  host: { id: 'certifications', class: 'block' },
  imports: [MediaImg, ImgFallback, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="certifications-section" class="relative isolate overflow-hidden bg-[#666666] text-white">
      <img
        id="certifications-image"
        appMedia
        appImgFallback
        [src]="data().image"
        sizes="100vw"
        alt=""
        class="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        id="certifications-overlay"
        class="absolute inset-0 -z-10 bg-[linear-gradient(258.93deg,rgba(26,26,26,0.5)_10.2%,rgba(4,4,4,0.5)_96.38%)]"
      ></div>

      <div
        id="certifications-container"
        class="mx-auto grid min-h-[661px] max-w-[1440px] items-center gap-12 px-4 py-20 md:px-12 lg:px-[113px] lg:grid-cols-[456px_1fr] lg:gap-[26px] lg:pr-[112px]"
      >
        <div id="certifications-heading" class="lg:mt-[15px]">
          <h2 id="certifications-title" class="heading-1 max-w-[456px] lg:leading-[1.1]">{{ data().title }}</h2>
          <a id="certifications-cta" [href]="data().cta.href" class="btn btn-outline-light mt-6 w-full max-w-[297px] lg:mt-[26px] lg:h-[52px]">
            {{ data().cta.label }}
          </a>
        </div>

        <div id="certifications-content" class="lg:pt-[40px]">
          <p id="certifications-intro" class="max-w-[733px] text-base leading-6">{{ data().intro }}</p>
          <div id="certifications-list" class="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-[51px]">
            @for (cert of data().certifications; track $index) {
              @let key = 'certifications-item-' + (cert.name | slug);
              <div [id]="key">
                <h3 [id]="key + '-title'" class="title-2">{{ cert.name }}</h3>
                <p [id]="key + '-text'" class="mt-5 max-w-[341px] text-base leading-6">{{ cert.text }}</p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Certifications {
  readonly data = input.required<CertificationsSection>();
}
