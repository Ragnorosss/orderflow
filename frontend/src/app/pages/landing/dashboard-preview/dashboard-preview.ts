
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-preview',
  imports: [],
  templateUrl: './dashboard-preview.html',
  styleUrl: './dashboard-preview.scss',
})
export class DashboardPreview {
  readonly bars = [25, 42, 36, 58, 47, 68, 56, 81, 73, 92];
}
