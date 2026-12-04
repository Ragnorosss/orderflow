import { Component, computed, signal } from '@angular/core';

import {
  LucidePackage,
  LucideLayoutDashboard,
  LucideShoppingBag,
  LucideUsers,
  LucideChartNoAxesCombined,
  LucideArrowUpRight,
  LucideArrowDownRight,
  LucideSearch,
  LucideBell,
  LucideCalendarDays,
  LucideChevronDown,
  LucideCheck,
  LucideClock3,
  LucideCircleX,
  LucideBoxes,
  LucidePackageCheck,
  LucideAlertTriangle,
  LucideTrendingUp,
} from '@lucide/angular';

type PreviewPage = 'overview' | 'orders' | 'products' | 'customers' | 'analytics';

type OrderStatus = 'Completed' | 'Pending' | 'Cancelled';

interface PreviewOrder {
  id: string;
  customer: string;
  initials: string;
  product: string;
  amount: string;
  status: OrderStatus;
  date: string;
}

interface PreviewProduct {
  sku: string;
  name: string;
  category: string;
  price: string;
  stock: number;
}

interface PreviewCustomer {
  initials: string;
  name: string;
  email: string;
  orders: number;
  spent: string;
}

@Component({
  selector: 'app-dashboard-preview',
  standalone: true,
  imports: [
    LucidePackage,
    LucideLayoutDashboard,
    LucideShoppingBag,
    LucideUsers,
    LucideChartNoAxesCombined,
    LucideArrowUpRight,
    LucideArrowDownRight,
    LucideSearch,
    LucideBell,
    LucideCalendarDays,
    LucideChevronDown,
    LucideCheck,
    LucideClock3,
    LucideCircleX,
    LucideBoxes,
    LucidePackageCheck,
    LucideAlertTriangle,
    LucideTrendingUp,
  ],
  templateUrl: './dashboard-preview.html',
  styleUrl: './dashboard-preview.scss',
})
export class DashboardPreviewComponent {
  readonly activePage = signal<PreviewPage>('overview');

  readonly pageTitle = computed(() => {
    const titles: Record<PreviewPage, string> = {
      overview: 'Overview',
      orders: 'Orders',
      products: 'Products',
      customers: 'Customers',
      analytics: 'Analytics',
    };

    return titles[this.activePage()];
  });

  readonly bars = [
    { label: '01', height: 36 },
    { label: '02', height: 54 },
    { label: '03', height: 45 },
    { label: '04', height: 69 },
    { label: '05', height: 59 },
    { label: '06', height: 82 },
    { label: '07', height: 75 },
    { label: '08', height: 94 },
    { label: '09', height: 76 },
    { label: '10', height: 88 },
    { label: '11', height: 71 },
    { label: '12', height: 100 },
  ] as const;

  readonly orders: PreviewOrder[] = [
    {
      id: '#ORD-1024',
      customer: 'Olivia Martin',
      initials: 'OM',
      product: 'Wireless Headphones',
      amount: '$249.00',
      status: 'Completed',
      date: 'Today',
    },
    {
      id: '#ORD-1023',
      customer: 'James Wilson',
      initials: 'JW',
      product: 'Mechanical Keyboard',
      amount: '$129.50',
      status: 'Pending',
      date: 'Today',
    },
    {
      id: '#ORD-1022',
      customer: 'Sophia Brown',
      initials: 'SB',
      product: 'USB-C Hub',
      amount: '$79.00',
      status: 'Completed',
      date: 'Yesterday',
    },
    {
      id: '#ORD-1021',
      customer: 'Daniel Lee',
      initials: 'DL',
      product: 'Monitor Stand',
      amount: '$89.00',
      status: 'Cancelled',
      date: 'Yesterday',
    },
  ];

  readonly products: PreviewProduct[] = [
    {
      sku: 'WH-001',
      name: 'Wireless Headphones',
      category: 'Audio',
      price: '$249.00',
      stock: 128,
    },
    {
      sku: 'MK-002',
      name: 'Mechanical Keyboard',
      category: 'Accessories',
      price: '$129.50',
      stock: 64,
    },
    {
      sku: 'UH-003',
      name: 'USB-C Hub',
      category: 'Accessories',
      price: '$79.00',
      stock: 22,
    },
    {
      sku: 'MS-004',
      name: 'Monitor Stand',
      category: 'Workspace',
      price: '$89.00',
      stock: 8,
    },
  ];

  readonly customers: PreviewCustomer[] = [
    {
      initials: 'OM',
      name: 'Olivia Martin',
      email: 'olivia@example.com',
      orders: 18,
      spent: '$2,480',
    },
    {
      initials: 'JW',
      name: 'James Wilson',
      email: 'james@example.com',
      orders: 12,
      spent: '$1,840',
    },
    {
      initials: 'SB',
      name: 'Sophia Brown',
      email: 'sophia@example.com',
      orders: 9,
      spent: '$1,290',
    },
    {
      initials: 'DL',
      name: 'Daniel Lee',
      email: 'daniel@example.com',
      orders: 6,
      spent: '$890',
    },
  ];

  setPage(page: PreviewPage): void {
    this.activePage.set(page);
  }
}
