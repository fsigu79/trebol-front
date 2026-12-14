import { Routes } from '@angular/router';
import { provideLegalDocuments } from '../infrastructure/legal.providers';
import { LegalPage } from './pages/legal/legal.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'Privacy Policy | Trebol Roses',
    data: { kind: 'privacy-policy' },
    providers: [provideLegalDocuments()],
    component: LegalPage,
  },
] satisfies Routes;
