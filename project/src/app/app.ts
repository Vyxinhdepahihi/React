import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
    standalone: true,

imports: [RouterModule, RouterOutlet, Header, Footer],
  template: `
    <app-header></app-header>
    <main class="container py-4">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `
})
export class App {
  protected title = 'project';
}
