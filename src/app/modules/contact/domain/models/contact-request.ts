import { DomainError } from '@shared/domain/domain-error';

export interface ContactRequestProps {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Entidad de dominio: solicitud de contacto enviada desde la landing. */
export class ContactRequest {
  private constructor(private readonly props: ContactRequestProps) {}

  static create(input: ContactRequestProps): ContactRequest {
    const props: ContactRequestProps = {
      name: input.name?.trim() ?? '',
      email: input.email?.trim().toLowerCase() ?? '',
      phone: input.phone?.trim() || undefined,
      message: input.message?.trim() ?? '',
    };

    if (props.name.length < 2) {
      throw new DomainError('El nombre es obligatorio', 'CONTACT_INVALID_NAME');
    }
    if (!EMAIL_REGEX.test(props.email)) {
      throw new DomainError('El correo no es válido', 'CONTACT_INVALID_EMAIL');
    }
    if (props.message.length < 10) {
      throw new DomainError('El mensaje debe tener al menos 10 caracteres', 'CONTACT_INVALID_MESSAGE');
    }

    return new ContactRequest(props);
  }

  get name(): string {
    return this.props.name;
  }
  get email(): string {
    return this.props.email;
  }
  get phone(): string | undefined {
    return this.props.phone;
  }
  get message(): string {
    return this.props.message;
  }

  toPrimitives(): ContactRequestProps {
    return { ...this.props };
  }
}
