import { Routes } from '@angular/router';
import { provideFaqPage } from '../infrastructure/faq.providers';
import { FaqPage } from './pages/faq/faq.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'FAQ | Trebol Roses',
    providers: [provideFaqPage()],
    component: FaqPage,
  },
] satisfies Routes;
