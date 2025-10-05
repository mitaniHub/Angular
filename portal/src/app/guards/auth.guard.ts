import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state): boolean | UrlTree => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    const returnUrl = encodeURIComponent(state.url);
    return router.parseUrl(`/login?returnUrl=${returnUrl}`);
  }

  const required = route.data?.['roles'] as string[] | undefined;
  if (required && !auth.hasAnyRole(required)) {
    return router.parseUrl('/');
  }
  return true;
};
