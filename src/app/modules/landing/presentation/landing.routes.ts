import { Routes } from '@angular/router';
import { provideLanding } from '../infrastructure/landing.providers';
import { HomePage } from './pages/home/home.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'Trebol Roses · Ecuadorian Rose Farm Since 1997',
    providers: [provideLanding()],
    component: HomePage,
  },
] satisfies Routes;
