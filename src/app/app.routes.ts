import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'sumadora',
    loadComponent: () => import('./sumadora/sumadora.page').then((m) => m.SumadoraPage),
  },
  {
    path: 'traductor',
    loadComponent: () => import('./traductor/traductor.page').then((m) => m.TraductorPage),
  },
  {
    path: 'tabla',
    loadComponent: () => import('./tabla/tabla.page').then((m) => m.TablaPage),
  },
  {
    path: 'experiencia',
    loadComponent: () => import('./experiencia/experiencia.page').then((m) => m.ExperienciaPage),
  },
];
