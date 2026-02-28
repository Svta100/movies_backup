import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLoggedIn = localStorage.getItem('UserLogin');

  if (isLoggedIn === 'true') {
    
    return true; 
  }
  router.navigate(['user/login'], {
    queryParams: { returnUrl: state.url }
  });

  return false;
};
