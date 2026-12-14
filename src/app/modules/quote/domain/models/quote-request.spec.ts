import { describe, expect, it } from 'vitest';
import { QuoteRequestInput, validateQuoteRequest } from './quote-request';

const valid: QuoteRequestInput = {
  firstName: ' Jane ',
  lastName: 'Doe',
  company: '  ',
  email: ' Jane@Example.com ',
  country: 'US',
  phone: '+13055550123',
  importsFromEcuador: true,
  message: '',
  productIds: ['a', 'b', 'a'],
};

describe('validateQuoteRequest', () => {
  it('normaliza lo válido', () => {
    expect(validateQuoteRequest(valid)).toEqual({
      errors: {},
      payload: {
        firstName: 'Jane',
        lastName: 'Doe',
        company: null,
        email: 'jane@example.com',
        country: 'US',
        phone: '+13055550123',
        importsFromEcuador: true,
        message: null,
        productIds: ['a', 'b'],
      },
    });
  });

  it('marca cada campo con su error', () => {
    const { payload, errors } = validateQuoteRequest({
      ...valid,
      firstName: '',
      email: 'nope',
      country: 'ZZ',
      phone: null,
      importsFromEcuador: null,
      productIds: [],
    });
    expect(payload).toBeNull();
    expect(Object.keys(errors).sort()).toEqual(['country', 'email', 'firstName', 'importsFromEcuador', 'phone', 'products']);
  });
});

describe('validateQuoteRequest — mensaje de contacto', () => {
  it('no pide productos y marca el tipo', () => {
    const { payload, errors } = validateQuoteRequest({ ...valid, type: 'contact', productIds: [] });
    expect(errors).toEqual({});
    expect(payload).toMatchObject({ type: 'contact', productIds: [] });
  });

  it('ignora productos que llegaran por error', () => {
    expect(validateQuoteRequest({ ...valid, type: 'contact' }).payload?.productIds).toEqual([]);
  });

  it('una cotización sigue pidiendo productos y no manda el tipo', () => {
    expect(validateQuoteRequest({ ...valid, productIds: [] }).errors.products).toBeTruthy();
    expect(validateQuoteRequest(valid).payload).not.toHaveProperty('type');
  });
});

describe('validateQuoteRequest — entradas maliciosas', () => {
  const errorsOf = (change: Partial<QuoteRequestInput>) => validateQuoteRequest({ ...valid, ...change }).errors;

  it('acepta nombres reales con tildes, apóstrofos y guiones', () => {
    expect(errorsOf({ firstName: 'José María', lastName: "O'Neil-Peña" })).toEqual({});
    expect(errorsOf({ firstName: 'Zoë', lastName: 'St. John' })).toEqual({});
  });

  it('rechaza HTML, enlaces y símbolos en nombres', () => {
    expect(errorsOf({ firstName: '<script>alert(1)</script>' }).firstName).toMatch(/letters/);
    expect(errorsOf({ lastName: 'http://spam.example' }).lastName).toMatch(/letters/);
    expect(errorsOf({ firstName: '123' }).firstName).toMatch(/letters/);
  });

  it('rechaza caracteres de control, invisibles y de dirección', () => {
    expect(errorsOf({ firstName: 'Ja\u0000ne' }).firstName).toMatch(/invisible/);
    expect(errorsOf({ lastName: 'Doe\r\nBcc: x@y.com' }).lastName).toMatch(/invisible/);
    expect(errorsOf({ company: 'Acme‮evil' }).company).toMatch(/invisible/);
    expect(errorsOf({ email: 'ja​ne@example.com' }).email).toMatch(/valid email/);
  });

  it('empresa: sin enlaces ni < >', () => {
    expect(errorsOf({ company: 'Visit www.spam.com' }).company).toMatch(/links/);
    expect(errorsOf({ company: 'Acme <b>' }).company).toMatch(/links/);
    expect(errorsOf({ company: 'Flores & Co. (USA)' })).toEqual({});
  });

  it('email: una sola @ y parte local de hasta 64', () => {
    expect(errorsOf({ email: 'a@b@example.com' }).email).toBeTruthy();
    expect(errorsOf({ email: `${'a'.repeat(65)}@example.com` }).email).toBeTruthy();
  });

  it('mensaje: permite saltos de línea, no otros controles', () => {
    expect(errorsOf({ message: 'Hi,\nI need 200 boxes.\r\n\tThanks' })).toEqual({});
    expect(errorsOf({ message: 'Hi\u0007' }).message).toMatch(/invisible/);
  });

  it('país: solo códigos de la lista', () => {
    expect(errorsOf({ country: 'ZZ' }).country).toBeTruthy();
  });
});
