import { Routes } from '@angular/router';

/**
 * Cada página (y su contenido estático y providers) se carga al visitarla: `loadChildren` apunta al
 * `<modulo>.routes.ts` de su módulo, que registra los providers de la página. Así nada de eso va en el bundle inicial.
 */
export const routes: Routes = [
  { path: '', loadChildren: () => import('@modules/landing/presentation/landing.routes') },
  // "All Products" (/shop-all): filtros, orden y página van en la query (?category=&color=&length=&sort=&page=).
  {
    path: 'shop-all',
    title: 'All Products | Trebol Roses',
    loadComponent: () =>
      import('@modules/catalog/presentation/pages/catalog/catalog.page').then((m) => m.CatalogPage),
  },
  // "Get Your Quote" (/quote): datos del cliente + la lista de productos elegidos.
  {
    path: 'quote',
    title: 'Get Your Quote | Trebol Roses',
    loadComponent: () => import('@modules/quote/presentation/pages/quote/quote.page').then((m) => m.QuotePage),
  },
  // Páginas legales (misma plantilla; el documento lo indica data.kind en cada archivo de rutas).
  { path: 'privacy-policy', loadChildren: () => import('@modules/legal/presentation/privacy-policy.routes') },
  { path: 'terms-of-use', loadChildren: () => import('@modules/legal/presentation/terms-of-use.routes') },
  // "Our Quality Standards": clasificación, cadena de frío, trazabilidad y certificaciones.
  { path: 'quality', loadChildren: () => import('@modules/quality/presentation/quality.routes') },
  // "How to Buy": los dos caminos de compra y flete.
  { path: 'how-to-buy', loadChildren: () => import('@modules/how-to-buy/presentation/how-to-buy.routes') },
  // Preguntas frecuentes.
  { path: 'faq', loadChildren: () => import('@modules/faq/presentation/faq.routes') },
  // "Our Farm": historia, cifras, pilares, diferenciales y videos.
  { path: 'our-farm', loadChildren: () => import('@modules/farm/presentation/farm.routes') },
  // "Contact Us": formulario (llega al admin como solicitud tipo "contact"), equipo, horario y ubicación.
  { path: 'contact', loadChildren: () => import('@modules/contact/presentation/contact.routes') },
  // Detalle de un producto: /<slug de la categoría>/<slug del producto>; sin categoría, /shop-all/<slug>.
  // Va al final: cualquier ruta de dos segmentos que no sea otra página cae aquí.
  {
    path: ':category/:slug',
    loadComponent: () =>
      import('@modules/catalog/presentation/pages/product-detail/product-detail.page').then((m) => m.ProductDetailPage),
  },
  // Cualquier otra URL: página 404 (antes redirigía al inicio sin avisar).
  {
    path: '**',
    title: 'Page not found | Trebol Roses',
    loadComponent: () => import('@shared/ui/not-found/not-found').then((m) => m.NotFound),
  },
];
