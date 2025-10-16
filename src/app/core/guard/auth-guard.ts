import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { loginService } from '../../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(loginService);

  const isAuthenticated = authService.isAuthenticated();

  if (isAuthenticated) {
    return true;
  }

  router.navigate(['/login'], { 
    queryParams: { 
      returnUrl: state.url 
    }
  });
  
  return false;
};
