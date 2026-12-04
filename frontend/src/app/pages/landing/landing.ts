import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideArrowUpRight,
  LucideArrowDown,
  LucideFileSpreadsheet,
  LucideCircleCheck,
  LucideLayoutDashboard,
  LucideShieldCheck,
  LucideTrendingUp,
  LucideUpload,
  LucideClipboardList,
  LucideChartColumn,
} from '@lucide/angular';

import { setupLandingMotion } from '../../shared/animations/landing-motion';
import { DashboardPreviewComponent } from './dashboard-preview/dashboard-preview';

@Component({
  selector: 'app-landing',
  imports: [
    RouterLink,
    DashboardPreviewComponent,
    LucideArrowUpRight,
    LucideArrowDown,
    LucideFileSpreadsheet,
    LucideCircleCheck,
    LucideLayoutDashboard,
    LucideShieldCheck,
    LucideTrendingUp,
    LucideUpload,
    LucideClipboardList,
    LucideChartColumn,
  ],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const cleanup = setupLandingMotion(this.host.nativeElement);

      this.destroyRef.onDestroy(cleanup);
    });
  }
}
