import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginData = { username: '', password: '' };
  errorMessage = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  onLogin(): void {
    this.errorMessage = '';

    if (!this.loginData.username || !this.loginData.password) {
      this.errorMessage = 'Vui lòng nhập đầy đủ mã đăng nhập và mật khẩu!';
      return;
    }

    /*this.authService.login(this.loginData).subscribe({
      next: (res) => {
        console.log('Quyền của tài khoản này là:', res.role);
        const role = res.role;
        if (role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else if (role === 'LECTURER') {
          this.router.navigate(['/lecturer']);
        } else if (role === 'STUDENT') {
          this.router.navigate(['/student']);
        } else {
          this.router.navigate(['/unauthorized']);
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Đăng nhập thất bại, vui lòng thử lại!';
      }
    }); */

    this.authService.login(this.loginData).subscribe({
  next: (res: any) => {
    // 1. Lấy ra role (Đoạn này code cũ của bạn đã chạy đúng và tìm ra 'ADMIN')
    let rawRole = res.role || 
                  (res.user && res.user.role) || 
                  (res.data && res.data.role) || 
                  res.roleId;

    const role = rawRole ? String(rawRole).toUpperCase() : '';
    console.log('Quyền thực tế tìm được là:', role);

    // 2. 🌟 BƯỚC QUAN TRỌNG: Lưu vé thông hành vào localStorage để AuthGuard đọc
    if (res.token) {
      localStorage.setItem('token', res.token);
    }
    localStorage.setItem('role', role); // Lưu chữ 'ADMIN' hoặc 'STUDENT' vào đây

    // 3. Tiến hành điều hướng trang
    if (role === 'ADMIN' || role === '1') {
      this.router.navigate(['/admin']);
    } else if (role === 'LECTURER' || role === '2') {
      this.router.navigate(['/lecturer']);
    } else if (role === 'STUDENT' || role === '3') {
      this.router.navigate(['/student']);
    } else {
      this.router.navigate(['/unauthorized']);
    }
  },
  error: (err) => {
    this.errorMessage = err.error?.message || 'Đăng nhập thất bại, vui lòng thử lại!';
  }
});
  }
}