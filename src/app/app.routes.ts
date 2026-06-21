import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio', // Redirige automáticamente al inicio
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    // Cambiamos 'loadChildren' por 'loadComponent'
    loadComponent: () => import('./pages/inicio/inicio.page').then( m => m.InicioPage)
  },
  {
    path: 'informacion',
    // Cambiamos 'loadChildren' por 'loadComponent'
    loadComponent: () => import('./pages/informacion/informacion.page').then( m => m.InformacionPage)
  },
  {
    path: 'contacto',
    // Cambiamos 'loadChildren' por 'loadComponent'
    loadComponent: () => import('./pages/contacto/contacto.page').then( m => m.ContactoPage)
  },
];