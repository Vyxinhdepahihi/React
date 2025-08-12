import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Cho [(ngModel)], ngForm
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [CommonModule, FormsModule, RouterModule], // ✅ Bổ sung đầy đủ
})
export class LoginComponent {
  userData = {
    tenDN: '',
    matKhau: ''
  };

  onSubmit() {
    console.log('Đăng nhập', this.userData);
    // TODO: xử lý đăng nhập
  }
  suggest() {
  this.userData.tenDN = 'admin';
  this.userData.matKhau = '123456';
}

}
