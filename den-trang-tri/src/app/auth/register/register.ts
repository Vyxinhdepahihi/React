// src/app/auth/register.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Đăng ký</h2>
    <form (ngSubmit)="handleRegister()">
      <input [(ngModel)]="name" name="name" placeholder="Họ tên" />
      <input [(ngModel)]="email" name="email" placeholder="Email" />
      <input [(ngModel)]="password" name="password" type="password" placeholder="Mật khẩu" />
      <button type="submit">Đăng ký</button>
    </form>
    <p *ngIf="success">{{ success }}</p>
    <p *ngIf="error">{{ error }}</p>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  error = '';
  success = '';

  constructor(private auth: Auth, private router: Router) {}

  handleRegister() {
    this.auth.register(this.name, this.email, this.password).subscribe({
      next: () => {
        this.success = 'Đăng ký thành công';
        this.router.navigate(['/login']);
      },
      error: (err) => (this.error = 'Đăng ký thất bại')
    });
  }
}
