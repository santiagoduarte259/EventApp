import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./home/home.page').then(m => m.HomePage) },
  { path: 'detalle/:id', loadComponent: () => import('./pages/detalle/detalle.page').then(m => m.DetallePage) },
  { path: 'inscripcion/:id', loadComponent: () => import('./pages/inscripcion/inscripcion.page').then(m => m.InscripcionPage) },
  { path: 'consulta', loadComponent: () => import('./pages/consulta/consulta.page').then(m => m.ConsultaPage) },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
]
