import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../models/domain.models';
import { AuthStoreService } from '../services/auth-store.service';

export const organizationSelectedGuard: CanActivateFn = () => {
  const auth = inject(AuthStoreService);
  const router = inject(Router);
  const user = auth.currentUser();
  if (!user) return router.createUrlTree(['/login']);
  if (user.role === Role.SUPER_ADMIN) return true;
  if (!auth.selectedOrganizationId()) {
    return router.createUrlTree(['/selecionar-organizacao']);
  }
  return true;
};
