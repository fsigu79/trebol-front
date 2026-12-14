import { Routes } from '@angular/router';
import { provideContactPage } from '../infrastructure/contact-page.providers';
import { ContactPage } from './pages/contact/contact.page';

/** Rutas del módulo: se cargan solo al visitar la página, junto con su contenido (no van en el bundle inicial). */
export default [
  {
    path: '',
    title: 'Contact Us | Trebol Roses',
    providers: [provideContactPage()],
    component: ContactPage,
  },
] satisfies Routes;
