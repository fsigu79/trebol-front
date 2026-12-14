import { Routes } from '@angular/router';
import { provideHowToBuyPage } from '../infrastructure/how-to-buy.providers';
import { HowToBuyPage } from './pages/how-to-buy/how-to-buy.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'How to Buy | Trebol Roses',
    providers: [provideHowToBuyPage()],
    component: HowToBuyPage,
  },
] satisfies Routes;
