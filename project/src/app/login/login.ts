import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: number;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router, private http: HttpClient) {}

  onLogin() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Vui lòng nhập đầy đủ thông tin';
      return;
    }

    this.http.get<User[]>('http://localhost:3001/users').subscribe(users => {
      const user = users.find(u => u.username === this.username && u.password === this.password);
      if (!user) {
        this.errorMessage = 'Sai tên đăng nhập hoặc mật khẩu';
        return;
      }
      localStorage.setItem('currentUser', JSON.stringify(user));
      if (user.role === 1) {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/home']);
      }
    }, err => {
      this.errorMessage = 'Lỗi kết nối server';
      console.error(err);
    });
  }
}
