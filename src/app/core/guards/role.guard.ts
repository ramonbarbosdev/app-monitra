import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../models/domain.models';
import { AuthStoreService } from '../services/auth-store.service';

export const roleGuard = (allowedRoles: Role[]): CanActivateFn => {
  return () => {
    const authStore = inject(AuthStoreService);
    const router = inject(Router);
    if (!authStore.hasRole(allowedRoles)) {
      return router.createUrlTree(['/access-denied']);
    }
    return true;
  };
};
