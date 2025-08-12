import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './header.html',
})
export class Header implements OnInit {
  searchTerm = '';
  username: string | null = null;
  role: number | null = null;
  cartCount = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      const currentUser = localStorage.getItem('currentUser');
      if (currentUser) {
        const user = JSON.parse(currentUser);
        this.username = user.username;
        this.role = user.role;
      }
    }
  }

  updateCartCount() {
    if (typeof localStorage !== 'undefined') {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      this.cartCount = cart.length;
    }
  }

  searchProducts() {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/product'], {
        queryParams: { search: this.searchTerm.trim() },
      });
    }
  }

  logout() {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('currentUser');
    }
    this.username = null;
    this.role = null;
    this.router.navigate(['/login']);
  }
}
