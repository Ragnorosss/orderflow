
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { LandingHeader } from '../landing-header/landing-header';
import { LandingFooter } from '../landing-footer/landing-footer';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, LandingHeader, LandingFooter],
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.scss',
})
export class PublicLayout { }
