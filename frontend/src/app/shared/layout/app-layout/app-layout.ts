import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { animate } from 'motion';

import { Sidebar } from '../sidebar/sidebar';
import { DashboardHeader } from '../dashboard-header/dashboard-header';
import { DashboardFooter } from '../dashboard-footer/dashboard-footer';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Sidebar, DashboardHeader, DashboardFooter],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.scss',
})
export class AppLayout {
  readonly mobileMenuOpen = signal(false);

  private readonly pageContent = viewChild<ElementRef<HTMLElement>>('pageContent');

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  animatePage(): void {
    this.closeMobileMenu();

    const element = this.pageContent()?.nativeElement;

    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    animate(
      element,
      {
        opacity: [0.65, 1],
        transform: ['translateY(8px)', 'translateY(0px)'],
      },
      {
        duration: 0.32,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }
}
