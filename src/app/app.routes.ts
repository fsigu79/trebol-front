import { Routes } from '@angular/router';
import { provideLanding } from '@modules/landing/infrastructure/landing.providers';

export const routes: Routes = [
  {
    path: '',
    title: 'Trebol Roses · Ecuadorian Rose Farm Since 1997',
    providers: [provideLanding()],
    loadComponent: () =>
      import('@modules/landing/presentation/pages/home/home.page').then((m) => m.HomePage),
  },
  // "All Products" (/shop-all): filtros, orden y página van en la query (?category=&color=&length=&sort=&page=).
  {
    path: 'shop-all',
    title: 'All Products | Trebol Roses',
    loadComponent: () =>
      import('@modules/catalog/presentation/pages/catalog/catalog.page').then((m) => m.CatalogPage),
  },
  { path: '**', redirectTo: '' },
];
