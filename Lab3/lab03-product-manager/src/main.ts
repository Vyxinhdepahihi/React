import { bootstrapApplication } from '@angular/platform-browser';
import { ProductlistComponent } from './app/productlist/productlist';

bootstrapApplication(ProductlistComponent)
  .catch(err => console.error(err));