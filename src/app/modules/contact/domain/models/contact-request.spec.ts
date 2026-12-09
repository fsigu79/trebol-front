import { DomainError } from '@shared/domain/domain-error';
import { ContactRequest } from './contact-request';

describe('ContactRequest', () => {
  const valid = { name: ' Ana ', email: 'ANA@Mail.com ', message: 'Quiero más información' };

  it('normaliza los datos al crearse', () => {
    const request = ContactRequest.create(valid);
    expect(request.name).toBe('Ana');
    expect(request.email).toBe('ana@mail.com');
    expect(request.phone).toBeUndefined();
  });

  it('rechaza un correo inválido', () => {
    expect(() => ContactRequest.create({ ...valid, email: 'no-es-correo' })).toThrow(DomainError);
  });

  it('rechaza un mensaje demasiado corto', () => {
    expect(() => ContactRequest.create({ ...valid, message: 'hola' })).toThrow(DomainError);
  });
});
