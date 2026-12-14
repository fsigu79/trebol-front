/**
 * Enlace interno, para `routerLink`: ruta + ancla y/o query opcionales.
 * Así las anclas de la home (`/#origin`) funcionan también desde otras páginas, sin recargar.
 */
export interface SiteLink {
  label: string;
  path: string;
  fragment?: string;
  query?: Record<string, string>;
}

const page = (label: string, path: string): SiteLink => ({ label, path });
const home = (label: string, fragment: string): SiteLink => ({ label, path: '/', fragment });
const catalog = (label: string, category?: string): SiteLink =>
  category ? { label, path: '/shop-all', query: { category } } : { label, path: '/shop-all' };

/** Datos de marca compartidos por header y footer. */
export const SITE = {
  name: 'Trebol Roses',
  logo: 'images/logo-trebol-roses.png',
  nav: [
    { ...catalog('Products'), submenu: 'products' as const },
    page('Our Farm', '/our-farm'),
    page('Quality', '/quality'),
    page('How to buy', '/how-to-buy'),
    page('Contact Us', '/contact'),
  ],
  contact: {
    phone: '+593 99 869 8662',
    whatsapp: 'https://wa.me/593998698662',
    email: 'ventas@trebolroses.com',
    location: 'Cuenca, Ecuador',
  },
  social: [
    { icon: 'facebook-logo', label: 'Facebook', href: '#' },
    { icon: 'instagram-logo', label: 'Instagram', href: '#' },
    { icon: 'youtube-logo', label: 'YouTube', href: '#' },
  ],
  footerMenus: [
    {
      title: 'Products',
      links: [
        catalog('All Products'),
        catalog('Fresh-Cut Roses', 'fresh-cut-roses'),
        catalog('Tinted Roses', 'tinted-roses'),
        catalog('Bouquets', 'bouquets'),
        catalog('Flowers & Greenery', 'flowers-and-greenery'),
        home('Catalogs', 'product-lines'),
      ],
    },
    {
      title: 'Company',
      links: [
        page('Our Farm', '/our-farm'),
        page('Quality', '/quality'),
        page('How to Buy', '/how-to-buy'),
        page('FAQ', '/faq'),
        page('Contact', '/contact'),
      ],
    },
  ],
  badges: [
    { name: 'Flor Ecuador', image: 'images/badges/flor-ecuador.png', width: 65 },
    { name: 'BASC', image: 'images/badges/basc.png', width: 76 },
    { name: 'Expoflores', image: 'images/badges/expoflores.png', width: 160 },
  ],
} as const;
