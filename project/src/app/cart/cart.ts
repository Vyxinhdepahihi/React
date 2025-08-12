import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../shared/services/productservice';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
})
export class Cart implements OnInit {
  cart: Product[] = [];

  ngOnInit() {
    this.loadCart();
  }
  

  loadCart() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  getTotal() {
    return this.cart.reduce((sum, p) => sum + p.price, 0);
  }
  

  checkout() {
  if (this.cart.length === 0) {
    alert('Giỏ hàng trống, không thể thanh toán.');
    return;
  }

  // Giả sử xử lý thanh toán tại đây
  alert('Thanh toán thành công! Cảm ơn bạn đã mua hàng.');

  // Xóa giỏ hàng sau thanh toán
  this.cart = [];
  localStorage.removeItem('cart');
}

}
