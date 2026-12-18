import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { BestSellersSection } from '../../../domain/models/landing-content';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

@Component({
  selector: 'app-best-sellers',
  host: { id: 'best-sellers', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './best-sellers.html',
  styles: `
    .no-scrollbar {
      scrollbar-width: none;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
  `,
})
export class BestSellers {
  readonly data = input.required<BestSellersSection>();

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(false);

  protected scroll(direction: 1 | -1): void {
    const el = this.track().nativeElement;
    el.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' });
  }

  protected onScroll(): void {
    const el = this.track().nativeElement;
    this.atStart.set(el.scrollLeft <= 1);
    this.atEnd.set(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }
}
