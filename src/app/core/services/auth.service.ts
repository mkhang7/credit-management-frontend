import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Thay thế bằng cổng chạy Backend NodeJS thực tế của bạn
  private apiUrl = 'http://localhost:5000/api/auth'; 
  private http = inject(HttpClient);

  constructor() { }

  // Hàm gửi thông tin tài khoản lên Backend để xác thực
  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        // Nếu Backend trả về thành công, lưu token và role vào localStorage
        if (response && response.token) {
          this.saveSession(response.token, response.role);
        }
      })
    );
  }

  saveSession(token: string, role: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserRole(): string | null {
    return localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
}