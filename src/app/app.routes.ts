import { Routes } from '@angular/router';
import { ThankYouComponent } from './pages/thank-you/thank-you.component';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'thank-you', component: ThankYouComponent },
  { path: 'photography', loadComponent: () => import('./pages/photography/photography.component').then(m => m.PhotographyComponent) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent) },
];
