import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, resource, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SubmitQuoteUseCase } from '@modules/quote/application/use-cases/submit-quote.use-case';
import { QUOTE_LIMITS, QuoteErrors, QuoteField, QuoteRequestInput, validateQuoteRequest } from '@modules/quote/domain/models/quote-request';
import { CustomerFields } from '@modules/quote/presentation/components/customer-fields/customer-fields';
import { CustomerForm } from '@modules/quote/presentation/customer-form';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { PageBanner } from '@shared/ui/page-banner/page-banner';
import { GetContactPageUseCase } from '../../../application/use-cases/get-contact-page.use-case';
import { mapEmbedUrl, mapLinkUrl, whatsappUrl } from '../../../domain/models/contact-page';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

const FIELD_ORDER: Exclude<QuoteField, 'products'>[] = ['firstName', 'lastName', 'company', 'email', 'country', 'phone', 'importsFromEcuador', 'message'];

/**
 * "Contact Us" (/contact): formulario (llega al admin como solicitud de tipo "contact", sin productos),
 * equipo de ventas, horario, ubicación con mapa y acceso a "How to Buy".
 */
@Component({
  selector: 'app-contact-page',
  host: { id: 'contact-page', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe, CustomerFields, PageBanner],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.page.html',
})
export class ContactPage {
  private readonly submit = inject(SubmitQuoteUseCase);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly sanitizer = inject(DomSanitizer);

  private readonly getContent = inject(GetContactPageUseCase);
  protected readonly content = resource({ loader: () => this.getContent.execute() });
  protected readonly whatsappUrl = whatsappUrl;
  protected readonly limits = QUOTE_LIMITS;

  protected readonly customer = new CustomerForm('contact');
  protected readonly submitted = signal(false);
  protected readonly sending = signal(false);
  protected readonly sent = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly errors = signal<QuoteErrors>({});

  /** El mapa: la URL se arma con la búsqueda codificada, siempre hacia google.com. */
  protected readonly mapSrc = computed(() => {
    const query = this.content.value()?.location.mapQuery;
    return query ? this.sanitizer.bypassSecurityTrustResourceUrl(mapEmbedUrl(query)) : null;
  });
  protected readonly mapLink = computed(() => {
    const query = this.content.value()?.location.mapQuery;
    return query ? mapLinkUrl(query) : null;
  });

  private input(): QuoteRequestInput {
    return { ...this.customer.toInput(), type: 'contact', productIds: [] };
  }

  protected revalidate(): void {
    if (this.submitted()) this.errors.set(validateQuoteRequest(this.input()).errors);
  }

  protected async send(): Promise<void> {
    if (this.sending()) return;
    this.submitted.set(true);
    this.serverError.set(null);
    const errors = validateQuoteRequest(this.input()).errors;
    this.errors.set(errors);
    if (Object.keys(errors).length) return this.focusFirstError(errors);

    this.sending.set(true);
    try {
      const result = await this.submit.execute(this.input());
      if (!result.ok) {
        this.errors.set(result.errors);
        return this.focusFirstError(result.errors);
      }
      this.sent.set(true);
      setTimeout(() => this.host.nativeElement.querySelector('#contact-success')?.scrollIntoView({ block: 'center' }));
    } catch {
      this.serverError.set("We couldn't send your message. Please check your connection and try again.");
    } finally {
      this.sending.set(false);
    }
  }

  private focusFirstError(errors: QuoteErrors): void {
    const field = FIELD_ORDER.find((f) => errors[f]);
    if (!field) return;
    setTimeout(() => {
      const el = this.host.nativeElement.querySelector<HTMLElement>(`#${this.customer.fieldId(field)}`);
      el?.scrollIntoView({ block: 'center' });
      el?.focus({ preventScroll: true });
    });
  }
}
