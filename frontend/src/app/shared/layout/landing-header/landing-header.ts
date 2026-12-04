import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUpRight, LucideMenu, LucideX, LucideUserRound } from '@lucide/angular';
@Component({
  selector: 'app-landing-header',
  imports: [RouterLink, LucideArrowUpRight, LucideMenu, LucideX, LucideUserRound],
  templateUrl: './landing-header.html',
  styleUrl: './landing-header.scss',
})
export class LandingHeader {}
