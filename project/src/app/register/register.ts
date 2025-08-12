import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface User {
  id?: number;
  username: string;
  email: string;
  password: string;
  role: number;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  username = '';
  email = '';
  password = '';
  errors = {
    username: '',
    email: '',
    password: ''
  };
  private apiUrl = 'http://localhost:3001/users';

  constructor(private router: Router, private http: HttpClient) {}

  // validate một field (realtime)
  validateField(field: 'username' | 'email' | 'password') {
    // trim trước khi validate
    if (field === 'username') this.username = this.username.trim();
    if (field === 'email') this.email = this.email.trim().toLowerCase();
    if (field === 'password') this.password = this.password; // password giữ nguyên

    // reset lỗi cho field đó
    this.errors[field] = '';

    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (field === 'username') {
      if (!this.username) this.errors.username = 'Vui lòng nhập tên đăng nhập';
      else if (!usernameRegex.test(this.username))
        this.errors.username = 'Tên đăng nhập > 3 ký tự, không có ký tự đặc biệt';
    }

    if (field === 'email') {
      if (!this.email) this.errors.email = 'Vui lòng nhập email';
      else if (!emailRegex.test(this.email)) this.errors.email = 'Email không hợp lệ';
    }

    if (field === 'password') {
      if (!this.password) this.errors.password = 'Vui lòng nhập mật khẩu';
      else if (!passwordRegex.test(this.password))
        this.errors.password = 'Mật khẩu > 6 ký tự, chứa chữ & số';
    }
  }

  // validate trước khi submit
  validateForm(): boolean {
    // gọi validateField cho từng field (đảm bảo lỗi được set)
    this.validateField('username');
    this.validateField('email');
    this.validateField('password');

    return !this.errors.username && !this.errors.email && !this.errors.password;
  }

  onRegister() {
    // strip/normalize trước khi validate/submit
    this.username = this.username.trim();
    this.email = this.email.trim().toLowerCase();

    if (!this.validateForm()) return;

    // kiểm tra tồn tại (asynchronous)
    this.http.get<User[]>(this.apiUrl).subscribe({
      next: users => {
        const usernameExists = users.some(u => u.username === this.username);
        const emailExists = users.some(u => u.email === this.email);

        if (usernameExists) {
          this.errors.username = 'Tên đăng nhập đã tồn tại';
        }
        if (emailExists) {
          this.errors.email = 'Email đã được đăng ký';
        }
        if (usernameExists || emailExists) return;

        const newUser: User = {
          username: this.username,
          email: this.email,
          password: this.password,
          role: 0
        };

        this.http.post<User>(this.apiUrl, newUser).subscribe({
          next: () => {
            alert('Đăng ký thành công!');
            this.router.navigate(['/login']);
          },
          error: err => {
            console.error(err);
            alert('Có lỗi khi tạo user. Thử lại sau.');
          }
        });
      },
      error: err => {
        console.error(err);
        alert('Không thể lấy danh sách user. Kiểm tra json-server.');
      }
    });
  }
}
