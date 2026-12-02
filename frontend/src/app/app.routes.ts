
import { Routes } from '@angular/router';

import { PublicLayout } from './shared/layout/public-layout/public-layout';
import { AppLayout } from './shared/layout/app-layout/app-layout';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/landing/landing')
            .then(m => m.Landing),
      },
    ],
  },

  {
    path: 'demo',
    component: AppLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard')
            .then(m => m.Dashboard),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./pages/orders/orders-page')
            .then(m => m.OrdersPage),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./pages/customers/customers')
            .then(m => m.Customers),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/products/products')
            .then(m => m.Products),
      },
      {
        path: 'analytics',
        loadComponent: () =>
          import('./pages/analytics/analytics')
            .then(m => m.Analytics),
      },
      {
        path: 'import',
        loadComponent: () =>
          import('./pages/data-import/data-import')
            .then(m => m.DataImport),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/settings/settings')
            .then(m => m.Settings),
      },
    ],
  },

  {
    path: 'dashboard',
    redirectTo: 'demo/dashboard',
  },
  {
    path: 'orders',
    redirectTo: 'demo/orders',
  },
  {
    path: 'customers',
    redirectTo: 'demo/customers',
  },
  {
    path: 'products',
    redirectTo: 'demo/products',
  },
  {
    path: 'analytics',
    redirectTo: 'demo/analytics',
  },
  {
    path: 'import',
    redirectTo: 'demo/import',
  },
  {
    path: 'settings',
    redirectTo: 'demo/settings',
  },

  {
    path: '**',
    redirectTo: '',
  },
];
