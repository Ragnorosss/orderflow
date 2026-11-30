
import { Injectable, signal } from '@angular/core';

export type OrderStatus = 'NEW' | 'PROCESSING' | 'COMPLETED';

export interface Order {
  id: number;
  title: string;
  customer: string;
  total: number;
  createdAt: string;
  status: OrderStatus;
}

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private readonly _orders = signal<Order[]>([
    {
      id: 1,
      title: 'Order #001',
      customer: 'Olivia Martin',
      total: 249,
      createdAt: '2026-11-30',
      status: 'NEW',
    },
    {
      id: 2,
      title: 'Order #002',
      customer: 'James Wilson',
      total: 129.5,
      createdAt: '2026-11-29',
      status: 'PROCESSING',
    },
    {
      id: 3,
      title: 'Order #003',
      customer: 'Sophia Brown',
      total: 89,
      createdAt: '2026-11-28',
      status: 'COMPLETED',
    },
    {
      id: 4,
      title: 'Order #004',
      customer: 'Liam Johnson',
      total: 340,
      createdAt: '2026-11-27',
      status: 'NEW',
    },
    {
      id: 5,
      title: 'Order #005',
      customer: 'Emma Davis',
      total: 159,
      createdAt: '2026-11-26',
      status: 'PROCESSING',
    },
  ]);

  readonly orders = this._orders.asReadonly();

  updateStatus(orderId: number, status: OrderStatus): void {
    this._orders.update(orders =>
      orders.map(order =>
        order.id === orderId
          ? { ...order, status }
          : order
      )
    );
  }

  completeOrder(orderId: number): void {
    this.updateStatus(orderId, 'COMPLETED');
  }
}
