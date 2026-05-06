import { Injectable } from '@angular/core';
import { Role } from '../models/domain.models';
import { AuthStoreService } from './auth-store.service';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  constructor(private readonly authStore: AuthStoreService) {}

  canAccessGlobal(): boolean {
    return this.authStore.hasRole([Role.SUPER_ADMIN]);
  }

  canAccessOrgArea(): boolean {
    return this.authStore.hasRole([Role.ADMIN, Role.USER]);
  }

  canManageApis(): boolean {
    return this.authStore.hasRole([Role.ADMIN]);
  }

  canManageUsers(): boolean {
    return this.authStore.hasRole([Role.ADMIN]);
  }

  canManageNotifications(): boolean {
    return this.authStore.hasRole([Role.ADMIN]);
  }
}
