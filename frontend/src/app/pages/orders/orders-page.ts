
import { Component, computed, inject, signal } from '@angular/core';
import { OrdersService } from '../../features/orders/data-access/orders';

type OrderFilter = 'ALL' | 'NEW' | 'PROCESSING' | 'COMPLETED';

@Component({
  selector: 'app-orders-page',
  imports: [],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.scss',
})
export class OrdersPage {
  private readonly ordersService = inject(OrdersService);

  readonly orders = this.ordersService.orders;

  readonly selectedFilter = signal<OrderFilter>('ALL');
  readonly search = signal('');
  readonly selectedOrderId = signal<number | null>(null);

  readonly filters: { label: string; value: OrderFilter }[] = [
    { label: 'All', value: 'ALL' },
    { label: 'New', value: 'NEW' },
    { label: 'Processing', value: 'PROCESSING' },
    { label: 'Completed', value: 'COMPLETED' },
  ];

  readonly totalOrdersCount = computed(() => this.orders().length);

  readonly newOrdersCount = computed(() =>
    this.orders().filter(order => order.status === 'NEW').length
  );

  readonly processingOrdersCount = computed(() =>
    this.orders().filter(order => order.status === 'PROCESSING').length
  );

  readonly completedOrdersCount = computed(() =>
    this.orders().filter(order => order.status === 'COMPLETED').length
  );

  readonly filteredOrders = computed(() => {
    const filter = this.selectedFilter();
    const query = this.search().trim().toLowerCase();

    return this.orders().filter(order => {
      const matchesFilter =
        filter === 'ALL' || order.status === filter;

      const matchesSearch =
        String(order.id).includes(query) ||
        order.title.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  });

  readonly selectedOrder = computed(() => {
    const id = this.selectedOrderId();

    if (id === null) return null;

    return this.orders().find(order => order.id === id) ?? null;
  });

  setFilter(filter: OrderFilter): void {
    this.selectedFilter.set(filter);
  }

  updateSearch(value: string): void {
    this.search.set(value);
  }

  openDetails(orderId: number): void {
    this.selectedOrderId.set(orderId);
  }

  closeDetails(): void {
    this.selectedOrderId.set(null);
  }

  onOrderSelected(orderId: number): void {
    this.ordersService.completeOrder(orderId);
  }

  updateOrderStatus(orderId: number, value: string): void {
    if (
      value === 'NEW' ||
      value === 'PROCESSING' ||
      value === 'COMPLETED'
    ) {
      this.ordersService.updateStatus(orderId, value);
    }
  }

  formatCurrency(amount: number): string {
    return amount.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    });
  }

}
