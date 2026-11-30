import { Routes } from '@angular/router';
import { OrdersPage } from './features/orders/pages/orders-page/orders-page';
import { Landing } from './pages/landing/landing';


export const routes: Routes = [
  {
    path: '',
    component: Landing,
    pathMatch: 'full',
  },
  {
    path: 'orders',
    component: OrdersPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
