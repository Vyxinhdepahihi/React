import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user = { username: 'admin', password: '123456' };

  login(username: string, password: string): boolean {
    if (username === this.user.username && password === this.user.password) {
      localStorage.setItem('token', 'fake-jwt-token');
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
