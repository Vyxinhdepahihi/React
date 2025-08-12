import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../shared/services/productservice';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product.html',
})
export class ProductComponent implements OnInit {
  filterText = '';
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Lấy danh sách sản phẩm
    this.productService.getProducts().subscribe(data => {
      this.products = data;

      // Sau khi load xong sản phẩm, áp dụng filter nếu có query param
      this.route.queryParams.subscribe(params => {
        if (params['search']) {
          this.filterText = params['search'];
        }
      });
    });
  }
 addToCart(product: Product) {
  let cart: Product[] = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

  filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.filterText.toLowerCase())
    );
  }
}
