
import { Component, computed, signal } from '@angular/core';

type Period = '6m' | '12m';

interface MonthlySales {
  month: string;
  revenue: number;
  orders: number;
}

interface TopProduct {
  id: number;
  name: string;
  unitsSold: number;
  revenue: number;
}

@Component({
  selector: 'app-analytics',
  imports: [],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics {
  readonly period = signal<Period>('12m');

  readonly monthlySales: MonthlySales[] = [
    { month: 'Jan', revenue: 3600, orders: 62 },
    { month: 'Feb', revenue: 4200, orders: 70 },
    { month: 'Mar', revenue: 3900, orders: 65 },
    { month: 'Apr', revenue: 5400, orders: 88 },
    { month: 'May', revenue: 5100, orders: 84 },
    { month: 'Jun', revenue: 6300, orders: 101 },
    { month: 'Jul', revenue: 5900, orders: 94 },
    { month: 'Aug', revenue: 7100, orders: 115 },
    { month: 'Sep', revenue: 6600, orders: 108 },
    { month: 'Oct', revenue: 8200, orders: 128 },
    { month: 'Nov', revenue: 7800, orders: 123 },
    { month: 'Dec', revenue: 10350, orders: 207 },
  ];

  readonly topProducts: TopProduct[] = [
    { id: 1, name: 'Wireless Headphones', unitsSold: 284, revenue: 36636 },
    { id: 2, name: 'Smart Watch', unitsSold: 196, revenue: 48804 },
    { id: 3, name: 'USB-C Hub', unitsSold: 173, revenue: 10207 },
    { id: 4, name: 'Mechanical Keyboard', unitsSold: 142, revenue: 21158 },
  ];

  readonly sales = computed(() =>
    this.period() === '6m'
      ? this.monthlySales.slice(-6)
      : this.monthlySales,
  );

  readonly totalRevenue = computed(() =>
    this.sales().reduce((sum, item) => sum + item.revenue, 0),
  );

  readonly totalOrders = computed(() =>
    this.sales().reduce((sum, item) => sum + item.orders, 0),
  );

  readonly averageOrderValue = computed(() => {
    const orders = this.totalOrders();

    return orders > 0 ? this.totalRevenue() / orders : 0;
  });

  readonly growth = computed(() => {
    const data = this.sales();

    if (data.length < 2) return 0;

    const previous = data[data.length - 2].revenue;
    const current = data[data.length - 1].revenue;

    return previous > 0
      ? ((current - previous) / previous) * 100
      : 0;
  });

  readonly maxRevenue = computed(() =>
    Math.max(...this.sales().map(item => item.revenue), 1),
  );

  readonly maxOrders = computed(() =>
    Math.max(...this.sales().map(item => item.orders), 1),
  );

  setPeriod(value: Period): void {
    this.period.set(value);
  }

  revenueHeight(value: number): number {
    return (value / this.maxRevenue()) * 100;
  }

  ordersHeight(value: number): number {
    return (value / this.maxOrders()) * 100;
  }

  formatCurrency(value: number): string {
    return value.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    });
  }

  formatNumber(value: number): string {
    return value.toLocaleString('en-US');
  }
}
