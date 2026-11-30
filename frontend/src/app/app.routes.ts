
import { Routes } from '@angular/router';

import { Landing } from './pages/landing/landing';
import { Dashboard } from './pages/dashboard/dashboard';
import { AppLayout } from './shared/layout/app-layout/app-layout';
import { Customers } from './pages/customers/customers';
import { Products } from './pages/products/products';
import { Analytics } from './pages/analytics/analytics';
import { Settings } from './pages/settings/settings';
import { OrdersPage } from './pages/orders/orders-page';

export const routes: Routes = [
  {
    path: '',
    component: Landing,
    pathMatch: 'full',
  },
  {
    path: '',
    component: AppLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'orders', component: OrdersPage },
      { path: 'customers', component: Customers },
      { path: 'products', component: Products },
      { path: 'analytics', component: Analytics },
      { path: 'settings', component: Settings },
    ],
  },
];
