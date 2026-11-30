import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardPreview } from './dashboard-preview/dashboard-preview';

@Component({
  imports: [RouterLink, DashboardPreview],
  selector: 'app-landing',
  styleUrl: './landing.scss',
  templateUrl: './landing.html',
})
export class Landing {

  readonly features = [
    {
      id: 'orders',
      icon: '📦',
      title: 'Orders in one place',
      description:
        'Track fulfillment and keep every customer updated.',
    },
    {
      id: 'inventory',
      icon: '📊',
      title: 'Inventory visibility',
      description:
        'Know what is available and prevent overselling.',
    },
    {
      id: 'analytics',
      icon: '📈',
      title: 'Actionable analytics',
      description:
        'Make decisions using clear performance insights.',
    },
  ];

}
