
import { Component, computed, inject, signal } from '@angular/core';

import { OrderCard } from '../../ui/order-card/order-card';
import { OrdersService } from '../../data-access/orders';

type OrderFilter = 'ALL' | 'NEW' | 'PROCESSING' | 'COMPLETED';

@Component({
  selector: 'app-orders-page',
  imports: [OrderCard],
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  private readonly ordersService = inject(OrdersService);

  readonly selectedFilter = signal<OrderFilter>('ALL');

  readonly orders = this.ordersService.orders;

  readonly filteredOrders = computed(() => {
    const filter = this.selectedFilter();

    if (filter === 'ALL') {
      return this.orders();
    }

    return this.orders().filter(
      order => order.status === filter
    );
  });

  readonly newOrdersCount = computed(() =>
    this.orders().filter(order => order.status === 'NEW').length
  );

  setFilter(filter: OrderFilter): void {
    this.selectedFilter.set(filter);
  }

  onOrderSelected(orderId: number): void {
    this.ordersService.completeOrder(orderId);
  }
}
