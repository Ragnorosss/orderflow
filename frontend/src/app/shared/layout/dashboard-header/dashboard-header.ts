import { Component, computed, output, signal, inject } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import {
  LucideMenu,
  LucideChevronRight,
  LucideSearch,
  LucideBell,
  LucideArrowUpRight,
  LucideX,
  LucideLayoutDashboard,
} from '@lucide/angular';

@Component({
  selector: 'app-dashboard-header',
  imports: [
    RouterLink,
    LucideMenu,
    LucideChevronRight,
    LucideSearch,
    LucideBell,
    LucideArrowUpRight,
    LucideX,
    LucideLayoutDashboard,
  ],
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.scss',
})
export class DashboardHeader {
  readonly menuToggle = output<void>();

  private readonly router = inject(Router);

  readonly currentUrl = signal(this.router.url);
  readonly searchOpen = signal(false);
  readonly notificationOpen = signal(false);
  readonly searchQuery = signal('');

  readonly pages = [
    { label: 'Overview', path: '/demo/dashboard' },
    { label: 'Orders', path: '/demo/orders' },
    { label: 'Customers', path: '/demo/customers' },
    { label: 'Products', path: '/demo/products' },
    { label: 'Analytics', path: '/demo/analytics' },
    { label: 'Import data', path: '/demo/import' },
    { label: 'Settings', path: '/demo/settings' },
  ] as const;

  readonly currentPage = computed(() => {
    const path = this.currentUrl().split('?')[0].split('#')[0];

    return this.pages.find((page) => page.path === path)?.label ?? 'Workspace';
  });

  readonly filteredPages = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();

    return this.pages.filter((page) => page.label.toLowerCase().includes(query));
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects);
        this.closePanels();
      });
  }

  toggleSearch(): void {
    this.notificationOpen.set(false);
    this.searchOpen.update((open) => !open);
  }

  toggleNotifications(): void {
    this.searchOpen.set(false);
    this.notificationOpen.update((open) => !open);
  }

  updateSearch(value: string): void {
    this.searchQuery.set(value);
  }

  closePanels(): void {
    this.searchOpen.set(false);
    this.notificationOpen.set(false);
    this.searchQuery.set('');
  }
}
