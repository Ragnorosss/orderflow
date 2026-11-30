
import { Injectable, signal } from '@angular/core';

export interface Order {
  id: number;
  title: string;
  status: 'NEW' | 'PROCESSING' | 'COMPLETED';
}

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private readonly _orders = signal<Order[]>([
    { id: 1, title: 'Order #001', status: 'NEW' },
    { id: 2, title: 'Order #002', status: 'PROCESSING' },
    { id: 3, title: 'Order #003', status: 'COMPLETED' },
  ]);

  readonly orders = this._orders.asReadonly();

  completeOrder(orderId: number): void {
    this._orders.update(orders =>
      orders.map(order =>
        order.id === orderId
          ? { ...order, status: 'COMPLETED' }
          : order
      )
    );
  }
}
