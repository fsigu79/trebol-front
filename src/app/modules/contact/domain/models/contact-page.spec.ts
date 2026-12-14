import { describe, expect, it } from 'vitest';
import { mapEmbedUrl, mapLinkUrl, whatsappUrl } from './contact-page';

describe('contact-page', () => {
  it('arma el enlace de WhatsApp solo con los dígitos', () => {
    expect(whatsappUrl('+593 99 869 8662')).toBe('https://wa.me/593998698662');
    expect(whatsappUrl('—')).toBeNull();
  });

  it('codifica la búsqueda del mapa', () => {
    expect(mapEmbedUrl('Trebol Roses, Cuenca')).toBe('https://www.google.com/maps?q=Trebol%20Roses%2C%20Cuenca&hl=en&output=embed');
    expect(mapLinkUrl('A & B')).toContain('query=A%20%26%20B');
  });
});
