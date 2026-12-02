
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { DashboardHeader } from '../dashboard-header/dashboard-header';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Sidebar, DashboardHeader],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.scss',
})
export class AppLayout { }
