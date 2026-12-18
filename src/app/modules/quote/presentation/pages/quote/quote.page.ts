import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, resource, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GetProductDetailUseCase } from '@modules/catalog/application/use-cases/get-product-detail.use-case';
import { ProductDetail, productPath } from '@modules/catalog/domain/models/product-detail';
import { ImgFallback } from '@shared/ui/img-fallback/img-fallback.directive';
import { ImgSkeleton } from '@shared/ui/img-skeleton/img-skeleton.directive';
import { SlugPipe } from '@shared/ui/pipes/slug.pipe';
import { SubmitQuoteUseCase } from '../../../application/use-cases/submit-quote.use-case';
import { QuoteItem } from '../../../domain/models/quote';
import { QUOTE_LIMITS, QuoteErrors, QuoteField, QuoteRequestInput, UnavailableProductsError, validateQuoteRequest } from '../../../domain/models/quote-request';
import { CustomerFields } from '../../components/customer-fields/customer-fields';
import { CustomerForm } from '../../customer-form';
import { QuoteListStore } from '../../quote-list.store';
import { MediaImg } from '@shared/ui/media-img/media-img.directive';

/** Un producto de la lista con sus opciones ya cargadas (null = ya no está publicado). */
interface QuoteRow {
  item: QuoteItem;
  detail: ProductDetail | null | undefined;
}

/** Orden en que se enfoca el primer campo con error. */
const FIELD_ORDER: QuoteField[] = ['firstName', 'lastName', 'company', 'email', 'country', 'phone', 'importsFromEcuador', 'products', 'message'];

/**
 * "Get Your Quote" (/quote): datos del cliente y la lista de productos elegidos (con sus colores, largos y cajas).
 * Al enviar, la lista se vacía y se muestra la confirmación.
 */
@Component({
  selector: 'app-quote-page',
  host: { id: 'quote-page', class: 'block' },
  imports: [MediaImg, RouterLink, ImgFallback, ImgSkeleton, SlugPipe, CustomerFields],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quote.page.html',
})
export class QuotePage {
  private readonly getDetail = inject(GetProductDetailUseCase);
  private readonly submitQuote = inject(SubmitQuoteUseCase);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly quote = inject(QuoteListStore);

  protected readonly limits = QUOTE_LIMITS;
  protected readonly productPath = productPath;
  /** Datos del cliente (los campos los dibuja <app-customer-fields>). */
  protected readonly customer = new CustomerForm('quote');

  // Estado
  protected readonly submitted = signal(false);
  protected readonly sending = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly errors = signal<QuoteErrors>({});
  protected readonly success = signal<{ reference: string | null } | null>(null);
  /** Para "Undo" después de "Clear Cart". */
  protected readonly cleared = signal<QuoteItem[] | null>(null);
  /** Los que el backend dijo que ya no están disponibles. */
  private readonly rejected = signal<Set<string>>(new Set());

  /** Opciones de cada producto de la lista (se piden al abrir la página o al cambiar la lista). */
  private readonly details = resource({
    params: () => this.quote.items().map((i) => i.slug),
    loader: async ({ params }) => {
      const entries = await Promise.all(
        params.map(async (slug) => [slug, await this.getDetail.execute(slug).catch(() => undefined)] as const),
      );
      return new Map(entries);
    },
  });

  protected readonly rows = computed<QuoteRow[]>(() => {
    const details = this.details.value();
    const rejected = this.rejected();
    return this.quote.items().map((item) => ({
      item,
      detail: rejected.has(item.productId) ? null : details?.get(item.slug),
    }));
  });
  private readonly availableIds = computed(() =>
    this.rows()
      .filter((r) => r.detail !== null)
      .map((r) => r.item.productId),
  );

  // Textos de cada producto
  protected colorsText(d: ProductDetail): string {
    return d.colors.map((c) => c.name).join(' - ') || '—';
  }
  protected lengthsText(d: ProductDetail): string {
    return d.stemLengths.map((l) => l.label.replace(/\s+/g, '').toLowerCase()).join(' - ') || '—';
  }
  /** "EB 90CM", "HB 100CM" → "EB - HB" (el tipo de caja, sin repetir). */
  protected packingText(d: ProductDetail): string {
    return [...new Set(d.boxes.map((b) => b.name.trim().split(/\s+/)[0]))].join(' - ') || '—';
  }

  protected remove(productId: string): void {
    this.cleared.set(null);
    this.quote.remove(productId);
    this.revalidate();
  }

  protected clearCart(): void {
    this.cleared.set(this.quote.items());
    this.quote.clear();
    this.revalidate();
  }

  protected undoClear(): void {
    const items = this.cleared();
    if (!items) return;
    for (const item of items) if (!this.quote.has(item.productId)) this.quote.toggle(item);
    this.cleared.set(null);
    this.revalidate();
  }

  /** Después del primer intento, los errores se actualizan mientras se escribe. */
  protected revalidate(): void {
    if (this.submitted()) this.errors.set(this.validate());
  }

  protected async send(): Promise<void> {
    if (this.sending()) return;
    this.submitted.set(true);
    this.serverError.set(null);
    const errors = this.validate();
    this.errors.set(errors);
    if (Object.keys(errors).length) {
      this.focusFirstError(errors);
      return;
    }
    this.sending.set(true);
    try {
      const result = await this.submitQuote.execute(this.input());
      if (!result.ok) {
        this.errors.set(result.errors);
        this.focusFirstError(result.errors);
        return;
      }
      this.success.set({ reference: result.reference });
      this.quote.clear();
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch (error) {
      if (error instanceof UnavailableProductsError) {
        this.rejected.set(new Set(error.productIds));
        this.serverError.set(
          'Some products in your list are no longer available. Remove them and send your request again.',
        );
      } else {
        this.serverError.set("We couldn't send your request. Please check your connection and try again.");
      }
    } finally {
      this.sending.set(false);
    }
  }

  private input(): QuoteRequestInput {
    return { ...this.customer.toInput(), productIds: this.availableIds() };
  }

  /** Misma validación que al enviar (dominio), sin llamar al backend. */
  private validate(): QuoteErrors {
    return validateQuoteRequest(this.input()).errors;
  }

  private focusFirstError(errors: QuoteErrors): void {
    const field = FIELD_ORDER.find((f) => errors[f]);
    if (!field) return;
    setTimeout(() => {
      const id = field === 'products' ? 'quote-list-title' : this.customer.fieldId(field);
      const el = this.host.nativeElement.querySelector<HTMLElement>(`#${id}`);
      el?.scrollIntoView({ block: 'center' });
      el?.focus({ preventScroll: true });
    });
  }
}
