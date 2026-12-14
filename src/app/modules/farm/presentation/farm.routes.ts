import { Routes } from '@angular/router';
import { provideFarmPage } from '../infrastructure/farm.providers';
import { FarmPage } from './pages/farm/farm.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'Our Farm | Trebol Roses',
    providers: [provideFarmPage()],
    component: FarmPage,
  },
] satisfies Routes;
