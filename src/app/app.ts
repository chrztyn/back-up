import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Main } from './main/main';
import { Partners } from './partners/partners';
import { About } from './about/about';
import { Join } from './join/join';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Main, Partners, About, Join, RouterLink, RouterLinkActive ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('conference-badging');
}
