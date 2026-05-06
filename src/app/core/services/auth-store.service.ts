import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AppUser, Role } from '../models/domain.models';
import { AuthMapper } from '../auth/auth.mapper';
import { LoginRequestDto } from '../auth/auth.dto';
import { MockAuthApiService } from '../auth/mock-auth-api.service';

@Injectable({ providedIn: 'root' })
export class AuthStoreService {
  private readonly userState = signal<AppUser | null>(null);
  private readonly accessTokenState = signal<string | null>(null);
  private readonly selectedOrganizationIdState = signal<string | null>(null);
  readonly currentUser = this.userState.asReadonly();
  readonly accessToken = this.accessTokenState.asReadonly();
  readonly selectedOrganizationId = this.selectedOrganizationIdState.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly role = computed(() => this.currentUser()?.role ?? null);
  readonly requiresOrganizationSelection = computed(() => {
    const user = this.currentUser();
    if (!user || user.role === Role.SUPER_ADMIN) return false;
    return user.allowedOrganizationIds.length > 1 && !this.selectedOrganizationId();
  });

  constructor(
    private readonly authApi: MockAuthApiService,
    private readonly router: Router
  ) {}

  async login(payload: LoginRequestDto): Promise<void> {
    const response = await this.authApi.login(payload);
    const user = AuthMapper.toUser(response);
    this.assertUserTenantInvariant(user);
    this.userState.set(user);
    this.accessTokenState.set(response.accessToken);
    if (user.role === Role.SUPER_ADMIN) {
      this.selectedOrganizationIdState.set(null);
      this.router.navigateByUrl('/app/super-admin/dashboard');
      return;
    }

    if (user.allowedOrganizationIds.length > 1) {
      this.selectedOrganizationIdState.set(null);
      this.router.navigateByUrl('/selecionar-organizacao');
      return;
    }

    this.selectedOrganizationIdState.set(user.allowedOrganizationIds[0] ?? user.organizationId);
    this.router.navigateByUrl('/app/org/dashboard');
  }

  hasRole(roles: Role[]): boolean {
    const role = this.currentUser()?.role;
    return !!role && roles.includes(role);
  }

  logout(): void {
    this.userState.set(null);
    this.accessTokenState.set(null);
    this.selectedOrganizationIdState.set(null);
    this.router.navigateByUrl('/login');
  }

  selectOrganization(organizationId: string): void {
    const user = this.currentUser();
    if (!user || user.role === Role.SUPER_ADMIN) {
      return;
    }
    if (!user.allowedOrganizationIds.includes(organizationId)) {
      throw new Error('Organização não permitida para este usuário.');
    }
    this.selectedOrganizationIdState.set(organizationId);
    this.router.navigateByUrl('/app/org/dashboard');
  }

  private assertUserTenantInvariant(user: AppUser): void {
    if (user.role === Role.SUPER_ADMIN && user.organizationId !== null) {
      throw new Error('SUPER_ADMIN nunca pode ter organizationId.');
    }
    if (user.role === Role.SUPER_ADMIN && user.allowedOrganizationIds.length > 0) {
      throw new Error('SUPER_ADMIN não deve possuir organizações permitidas.');
    }
    if ((user.role === Role.ADMIN || user.role === Role.USER) && !user.organizationId) {
      throw new Error('ADMIN e USER devem possuir organizationId.');
    }
    if ((user.role === Role.ADMIN || user.role === Role.USER) && user.allowedOrganizationIds.length === 0) {
      throw new Error('ADMIN e USER devem possuir ao menos uma organização permitida.');
    }
    if (
      (user.role === Role.ADMIN || user.role === Role.USER) &&
      user.organizationId &&
      !user.allowedOrganizationIds.includes(user.organizationId)
    ) {
      throw new Error('organizationId precisa estar dentro das organizações permitidas.');
    }
  }
}
