import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  LucidePackage,
  LucideLayoutDashboard,
  LucideShoppingBag,
  LucideUsers,
  LucideChartNoAxesCombined,
  LucideSettings2,
  LucideFileSpreadsheet,
  LucideArrowLeft,
  LucideChevronRight,
  LucideX,
} from '@lucide/angular';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    LucidePackage,
    LucideLayoutDashboard,
    LucideShoppingBag,
    LucideUsers,
    LucideChartNoAxesCombined,
    LucideSettings2,
    LucideFileSpreadsheet,
    LucideArrowLeft,
    LucideChevronRight,
    LucideX,
  ],
  host: {
    '[class.is-open]': 'mobileOpen()',
  },
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly mobileOpen = input(false);
  readonly navigate = output<void>();

  readonly navigation = [
    { label: 'Overview', path: '/demo/dashboard', icon: 'overview' },
    { label: 'Orders', path: '/demo/orders', icon: 'orders' },
    { label: 'Customers', path: '/demo/customers', icon: 'customers' },
    { label: 'Products', path: '/demo/products', icon: 'products' },
    { label: 'Analytics', path: '/demo/analytics', icon: 'analytics' },
    { label: 'Import data', path: '/demo/import', icon: 'import' },
    { label: 'Settings', path: '/demo/settings', icon: 'settings' },
  ] as const;
}
