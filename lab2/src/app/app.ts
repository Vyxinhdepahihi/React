import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { ProductlistComponent } from './productlist/productlist.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ProductlistComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'lab02-angular';
}
