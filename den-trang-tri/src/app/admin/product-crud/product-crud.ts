import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../shared/services/product';

@Component({
  selector: 'app-product-crud',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Quản lý sản phẩm</h2>
    <ul>
      <li *ngFor="let sp of sanPhams">
        {{ sp.ten }} - {{ sp.gia }}
      </li>
    </ul>
  `
})
export class ProductCrudComponent implements OnInit {
  sanPhams: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.sanPhams = this.productService.getAll(); // ✅ đúng chỗ
  }
}
