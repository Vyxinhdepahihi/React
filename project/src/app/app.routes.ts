import { Routes } from '@angular/router';
import {Home} from './home/home';
import {About} from './about/about';
import {Login} from './login/login';
import {ProductComponent} from './product/product';
import {ProductDetail} from './product-detail/product-detail';
import {Register} from './register/register';
import {Cart } from './cart/cart';
import {Admin } from './admin/admin';
    

export const routes: Routes = [
    { path: "", component: Home },
    { path: "about", component: About },
    { path: "login", component: Login },
      { path: 'admin', component: Admin},

    { path: "product/:id", component: ProductDetail },  
    { path: "product", component: ProductComponent },
    { path: "register", component: Register },
    { path: "cart", component: Cart },
    { path: "**", redirectTo: ""},
];
