import { describe, expect, it } from 'vitest';
import { countryList, defaultCountry, toE164 } from './countries';

describe('países y teléfonos', () => {
  it('lista ordenada por nombre con su código', () => {
    const names = new Intl.DisplayNames(['en'], { type: 'region' });
    const list = countryList((c) => names.of(c));
    expect(list.find((c) => c.code === 'EC')).toEqual({ code: 'EC', name: 'Ecuador', dialCode: '593' });
    expect(list.map((c) => c.name)).toEqual([...list.map((c) => c.name)].sort((a, b) => a.localeCompare(b, 'en')));
  });

  it('país por defecto desde el idioma del navegador', () => {
    expect(defaultCountry(['es-EC', 'es'])).toBe('EC');
    expect(defaultCountry(['en'])).toBe('US');
    expect(defaultCountry(['xx-ZZ'])).toBe('US');
  });

  it('arma el número internacional', () => {
    expect(toE164('1', '(305) 555-0123')).toBe('+13055550123');
    expect(toE164('593', '099 869 8662')).toBe('+593998698662');
    expect(toE164('593', '+593 99 869 8662')).toBe('+593998698662');
    expect(toE164('52', '0052 55 1234 5678')).toBe('+525512345678');
    expect(toE164('1', '12')).toBeNull();
    expect(toE164('1', '')).toBeNull();
  });
});
