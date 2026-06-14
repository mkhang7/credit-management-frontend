import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // 1. Kiểm tra xem người dùng đã đăng nhập chưa
  if (!authService.isLoggedIn()) {
    // Nếu chưa đăng nhập -> Đá bay về trang login ngay lập tức
    router.navigate(['/login']);
    return false;
  }

  // 2. Lấy danh sách các quyền (Roles) được phép truy cập vào tuyến đường này (được cấu hình ở app.routes.ts)
  const requiredRoles = route.data['roles'] as Array<string>;

  // Nếu tuyến đường không yêu cầu quyền cụ thể nào -> Cho phép qua
  if (!requiredRoles || requiredRoles.length === 0) {
    return true;
  }

  // 3. Lấy quyền thực tế của người dùng từ bộ nhớ
  const userRole = authService.getUserRole();

  // Kiểm tra quyền của người dùng có nằm trong danh sách quyền hợp lệ không
  if (userRole && requiredRoles.includes(userRole)) {
    return true; // Hợp lệ -> Cho phép truy cập trang
  } else {
    // Không đủ thẩm quyền (Ví dụ: Sinh viên mò vào /admin) -> Đá sang trang báo lỗi
    router.navigate(['/unauthorized']);
    return false;
  }
};