import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProductService, Product } from '../shared/services/productservice';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './product-detail.html'
})
export class ProductDetail implements OnInit {
  product?: Product;
  similarProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    // Lấy chi tiết sản phẩm
    this.productService.getProductById(id).subscribe(data => {
      this.product = data;

      // Lấy sản phẩm tương tự
      this.productService.getProducts().subscribe(products => {
        this.similarProducts = products
          .filter(p => p.id !== id) 
          .slice(0, 8); 
      });
    });
  }
}
