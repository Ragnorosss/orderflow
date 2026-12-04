import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LucideArrowUpRight, LucideShieldCheck } from '@lucide/angular';

@Component({
  selector: 'app-dashboard-footer',
  imports: [RouterLink, LucideArrowUpRight, LucideShieldCheck],
  templateUrl: './dashboard-footer.html',
  styleUrl: './dashboard-footer.scss',
})
export class DashboardFooter {
  readonly year = new Date().getFullYear();
}
