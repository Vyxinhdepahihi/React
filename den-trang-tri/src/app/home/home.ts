import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../shared/services/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1 class="text-2xl font-bold mb-4">Đèn trang trí nổi bật</h1>
    <div class="grid grid-cols-3 gap-4">
      <div *ngFor="let sp of sanPhams" class="border p-4">
        <img [src]="sp.hinhAnh" class="w-full h-40 object-cover" />
        <h2 class="font-semibold">{{ sp.ten }}</h2>
        <p>{{ sp.gia | number }}₫</p>
        <button class="bg-blue-500 text-white px-4 py-1 rounded">Thêm vào giỏ</button>
      </div>
    </div>
  `
})
export class HomeComponent {
  sanPhams: any[] = [];

  constructor(private productService: ProductService) {
    this.sanPhams = this.productService.getAll(); // giả lập
  }
}
