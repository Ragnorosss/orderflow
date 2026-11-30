
import { Component, computed, signal } from '@angular/core';

type StockFilter = 'all' | 'in-stock' | 'low-stock' | 'out-of-stock';

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  readonly search = signal('');
  readonly stockFilter = signal<StockFilter>('all');

  readonly products = signal<Product[]>([
    {
      id: 1,
      name: 'Wireless Headphones',
      sku: 'AUD-001',
      category: 'Electronics',
      price: 129,
      stock: 48,
    },
    {
      id: 2,
      name: 'Smart Watch',
      sku: 'WAT-002',
      category: 'Wearables',
      price: 249,
      stock: 12,
    },
    {
      id: 3,
      name: 'USB-C Hub',
      sku: 'ACC-003',
      category: 'Accessories',
      price: 59,
      stock: 4,
    },
    {
      id: 4,
      name: 'Mechanical Keyboard',
      sku: 'KEY-004',
      category: 'Electronics',
      price: 149,
      stock: 0,
    },
    {
      id: 5,
      name: 'Laptop Stand',
      sku: 'ACC-005',
      category: 'Accessories',
      price: 79,
      stock: 36,
    },
    {
      id: 6,
      name: 'Wireless Mouse',
      sku: 'ACC-006',
      category: 'Accessories',
      price: 49,
      stock: 25,
    },
  ]);

  readonly filteredProducts = computed(() => {
    const query = this.search().trim().toLowerCase();
    const filter = this.stockFilter();

    return this.products().filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesStock =
        filter === 'all' ||
        (filter === 'in-stock' && product.stock > 5) ||
        (filter === 'low-stock' &&
          product.stock > 0 &&
          product.stock <= 5) ||
        (filter === 'out-of-stock' && product.stock === 0);

      return matchesSearch && matchesStock;
    });
  });

  readonly totalProducts = computed(
    () => this.products().length,
  );

  readonly inStockProducts = computed(
    () => this.products().filter(p => p.stock > 5).length,
  );

  readonly lowStockProducts = computed(
    () => this.products().filter(p => p.stock > 0 && p.stock <= 5).length,
  );

  readonly outOfStockProducts = computed(
    () => this.products().filter(p => p.stock === 0).length,
  );

  updateSearch(value: string): void {
    this.search.set(value);
  }

  updateStockFilter(value: string): void {
    if (
      value === 'all' ||
      value === 'in-stock' ||
      value === 'low-stock' ||
      value === 'out-of-stock'
    ) {
      this.stockFilter.set(value);
    }
  }

  stockLabel(stock: number): string {
    if (stock === 0) return 'Out of stock';
    if (stock <= 5) return 'Low stock';
    return 'In stock';
  }
}
