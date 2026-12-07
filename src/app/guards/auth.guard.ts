import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estaAutenticat()) {
    return true;
  }

  // Conservem la URL original per tornar-hi un cop iniciada la sessió
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};
