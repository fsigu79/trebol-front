import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '@core/config/site.config';
import { ImgFallback } from '../img-fallback/img-fallback.directive';
import { Logo } from '../logo/logo';
import { SlugPipe } from '../pipes/slug.pipe';

@Component({
  selector: 'app-footer',
  host: { id: 'footer', class: 'block' },
  imports: [RouterLink, Logo, ImgFallback, SlugPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
}
