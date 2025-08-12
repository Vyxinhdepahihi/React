import { Routes } from '@angular/router';
import { ProductlistComponent } from './productlist/productlist';
import { ProductdetailComponent } from './productdetail/productdetail';
import { HomeComponent } from './home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductlistComponent },
  { path: 'products/:id', component: ProductdetailComponent }
];