
import { Component, computed, signal } from '@angular/core';

type CustomerStatus = 'Active' | 'Inactive';

interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  status: CustomerStatus;
}

@Component({
  selector: 'app-customers',
  imports: [],
  templateUrl: './customers.html',
  styleUrl: './customers.scss',
})
export class Customers {
  readonly search = signal('');

  readonly customers = signal<Customer[]>([
    {
      id: 1,
      name: 'Olivia Martin',
      email: 'olivia@example.com',
      orders: 18,
      totalSpent: 2450,
      status: 'Active',
    },
    {
      id: 2,
      name: 'James Wilson',
      email: 'james@example.com',
      orders: 12,
      totalSpent: 1890,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Sophia Brown',
      email: 'sophia@example.com',
      orders: 5,
      totalSpent: 420,
      status: 'Inactive',
    },
    {
      id: 4,
      name: 'Liam Johnson',
      email: 'liam@example.com',
      orders: 24,
      totalSpent: 3820,
      status: 'Active',
    },
    {
      id: 5,
      name: 'Emma Davis',
      email: 'emma@example.com',
      orders: 9,
      totalSpent: 1120,
      status: 'Active',
    },
    {
      id: 6,
      name: 'Noah Taylor',
      email: 'noah@example.com',
      orders: 2,
      totalSpent: 150,
      status: 'Inactive',
    },
  ]);

  readonly filteredCustomers = computed(() => {
    const query = this.search().toLowerCase().trim();

    if (!query) {
      return this.customers();
    }

    return this.customers().filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query),
    );
  });

  readonly totalCustomers = computed(
    () => this.customers().length,
  );

  readonly activeCustomers = computed(
    () =>
      this.customers().filter(
        (customer) => customer.status === 'Active',
      ).length,
  );

  readonly inactiveCustomers = computed(
    () => this.totalCustomers() - this.activeCustomers(),
  );

  updateSearch(value: string): void {
    this.search.set(value);
  }
}

