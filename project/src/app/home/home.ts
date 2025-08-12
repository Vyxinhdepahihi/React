import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService, Product} from '../shared/services/productservice';

interface Category {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './home.html'
})
export class Home implements OnInit {
  products: Product[] = [];
  categories: Category[] = [
    { id: 1, name: 'Đèn chùm', image: '/images/denchum1.jpg' },
    { id: 2, name: 'Đèn bàn', image: '/images/denban6.jpg' },
    { id: 3, name: 'Đèn thả trần', image: '/images/denoptran5.jpg' },
    { id: 4, name: 'Đèn sàn', image: '/images/densan11.jpg' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log('Dữ liệu API:', data);
        this.products = data.slice(0, 8);
      },
      error: (err) => {
        console.error('Lỗi gọi API:', err);
      }
    });
  }
}
