import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { UnauthorizedComponent } from './pages/unauthorized/unauthorized.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { LecturerLayoutComponent } from './layouts/lecturer-layout/lecturer-layout.component';
import { StudentLayoutComponent } from './layouts/student-layout/student-layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // 1. Các trang ai cũng vào được (Không cần đăng nhập)
  { path: 'login', component: LoginComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },

  // 2. Phân hệ Giao diện dành riêng cho ADMIN (Được bảo vệ bởi Auth Guard)
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    data: { roles: ['ADMIN'] }, // Chỉ role ADMIN mới được vào
    children: [
      // Các trang con của Admin (như quản lý môn học, import excel) sẽ viết ở đây sau này
    ]
  },

  // 3. Phân hệ Giao diện dành riêng cho GIẢNG VIÊN
  {
    path: 'lecturer',
    component: LecturerLayoutComponent,
    canActivate: [authGuard],
    data: { roles: ['LECTURER'] },
    children: [
      // Các trang con nhập điểm, xem danh sách lớp của giảng viên viết ở đây
    ]
  },

  // 4. Phân hệ Giao diện dành riêng cho SINH VIÊN
  {
    path: 'student',
    component: StudentLayoutComponent,
    canActivate: [authGuard],
    data: { roles: ['STUDENT'] },
    children: [
      // Các trang con xem tiến độ tốt nghiệp, check môn tiên quyết viết ở đây
    ]
  },

  // 5. Nếu gõ bậy đường dẫn hoặc đường dẫn trống -> Tự động đá về trang Login
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];