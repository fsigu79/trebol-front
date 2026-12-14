import { Routes } from '@angular/router';
import { provideQualityPage } from '../infrastructure/quality.providers';
import { QualityPage } from './pages/quality/quality.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'Our Quality Standards | Trebol Roses',
    providers: [provideQualityPage()],
    component: QualityPage,
  },
] satisfies Routes;
