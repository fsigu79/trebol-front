import { Routes } from '@angular/router';
import { provideLegalDocuments } from '../infrastructure/legal.providers';
import { LegalPage } from './pages/legal/legal.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'Terms of Use | Trebol Roses',
    data: { kind: 'terms-of-use' },
    providers: [provideLegalDocuments()],
    component: LegalPage,
  },
] satisfies Routes;
