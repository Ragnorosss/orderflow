
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly navigation = [
    { label: 'Overview', path: '/dashboard', exact: true },
    { label: 'Orders', path: '/orders', exact: false },
  ];

  readonly stats = [
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: '$128,430',
      change: '+12.8%',
      positive: true,
    },
    {
      id: 'orders',
      label: 'Total Orders',
      value: '2,486',
      change: '+8.2%',
      positive: true,
    },
    {
      id: 'customers',
      label: 'Customers',
      value: '1,284',
      change: '+6.4%',
      positive: true,
    },
    {
      id: 'products',
      label: 'Active Products',
      value: '348',
      change: '-2.1%',
      positive: false,
    },
  ];

  readonly revenue = [
    { month: 'Jan', value: 42 },
    { month: 'Feb', value: 58 },
    { month: 'Mar', value: 48 },
    { month: 'Apr', value: 72 },
    { month: 'May', value: 61 },
    { month: 'Jun', value: 85 },
    { month: 'Jul', value: 68 },
    { month: 'Aug', value: 92 },
    { month: 'Sep', value: 78 },
    { month: 'Oct', value: 100 },
    { month: 'Nov', value: 87 },
    { month: 'Dec', value: 96 },
  ];

  readonly recentOrders = [
    {
      id: 'ORD-1024',
      customer: 'Olivia Martin',
      date: 'Nov 30, 2026',
      amount: '$249.00',
      status: 'Completed',
    },
    {
      id: 'ORD-1023',
      customer: 'James Wilson',
      date: 'Nov 29, 2026',
      amount: '$129.50',
      status: 'Processing',
    },
    {
      id: 'ORD-1022',
      customer: 'Sophia Brown',
      date: 'Nov 28, 2026',
      amount: '$89.00',
      status: 'Pending',
    },
    {
      id: 'ORD-1021',
      customer: 'Liam Johnson',
      date: 'Nov 27, 2026',
      amount: '$340.00',
      status: 'Completed',
    },
  ];

}
