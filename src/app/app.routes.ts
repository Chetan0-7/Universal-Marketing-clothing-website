import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'works/uniforms',
    loadComponent: () =>
      import('./components/works/uniforms-detail/uniforms-detail.component').then(
        m => m.UniformsDetailComponent
      ),
  },
  {
    path: 'works/shirts',
    loadComponent: () =>
      import('./components/works/shirts-detail/shirts-detail.component').then(
        m => m.ShirtsDetailComponent
      ),
  },
  {
    path: 'works/custom',
    loadComponent: () =>
      import('./components/works/custom-detail/custom-detail.component').then(
        m => m.CustomDetailComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
