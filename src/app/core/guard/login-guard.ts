import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { loginService } from '../../services/auth';

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(loginService);

  if (authService.isAuthenticated()) {
    router.navigate(['/courses']);
    return false;
  }

  return true;
};