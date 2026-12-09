import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomainError } from '@shared/domain/domain-error';
import { SendContactRequestUseCase } from '../../../application/use-cases/send-contact-request.use-case';

type Status = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact-form',
  host: { id: 'contact-form', class: 'block' },
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private readonly sendContactRequest = inject(SendContactRequestUseCase);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly status = signal<Status>('idle');
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected isInvalid(control: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');
    this.errorMessage.set(null);

    try {
      await this.sendContactRequest.execute(this.form.getRawValue());
      this.status.set('success');
      this.form.reset();
    } catch (error) {
      this.status.set('error');
      this.errorMessage.set(
        error instanceof DomainError
          ? error.message
          : 'No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde.',
      );
    }
  }
}
