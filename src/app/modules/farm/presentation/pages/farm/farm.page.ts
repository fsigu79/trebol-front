import { ChangeDetectionStrategy, Component, inject, resource, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { GetFarmPageUseCase } from '../../../application/use-cases/get-farm-page.use-case';
import { safeExternalUrl, youtubeEmbedUrl, youtubePoster } from '../../../domain/models/farm-page';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/** "Our Farm" (/our-farm): cifras, historia, pilares, diferenciales (acordeón), videos y llamado a cotizar. */
@Component({
  selector: 'app-farm-page',
  host: { id: 'farm-page', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './farm.page.html',
})
export class FarmPage {
  private readonly getContent = inject(GetFarmPageUseCase);
  protected readonly content = resource({ loader: () => this.getContent.execute() });
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly safeUrl = safeExternalUrl;
  protected readonly poster = youtubePoster;

  /** The video playing in the page (its index), or null: the rest show YouTube's preview. */
  protected readonly playing = signal<number | null>(null);
  // Cached: a new SafeResourceUrl on every check would reload the iframe.
  private readonly embeds = new Map<string, SafeResourceUrl>();

  /** The player URL. The id was validated by youtubeVideoId, so it is safe to trust. */
  protected embedUrl(id: string): SafeResourceUrl {
    let url = this.embeds.get(id);
    if (!url) {
      url = this.sanitizer.bypassSecurityTrustResourceUrl(youtubeEmbedUrl(id));
      this.embeds.set(id, url);
    }
    return url;
  }

  /** Acordeón: uno abierto a la vez (el primero, al entrar). null = todos cerrados. */
  protected readonly openItem = signal<number | null>(0);

  protected toggle(index: number): void {
    this.openItem.update((current) => (current === index ? null : index));
  }
}
