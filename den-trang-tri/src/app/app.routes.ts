import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ProductCrudComponent } from './admin/product-crud/product-crud';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { Cart } from './cart/cart';
import { AuthGuard } from './shared/guards/auth';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'cart', component: Cart},
  {
    path: 'admin/products',
    component: ProductCrudComponent,
    canActivate: [AuthGuard]
  }
];
