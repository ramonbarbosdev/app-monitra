import { Injectable, computed } from '@angular/core';
import { Role } from '../models/domain.models';
import { AuthStoreService } from './auth-store.service';
import { MockApiService } from './mock-api.service';

@Injectable({ providedIn: 'root' })
export class TenantContextService {
  constructor(
    private readonly authStore: AuthStoreService,
    private readonly mockApi: MockApiService
  ) {}

  readonly tenantId = computed(() => {
    const user = this.authStore.currentUser();
    if (!user || user.role === Role.SUPER_ADMIN) return null;
    return this.authStore.selectedOrganizationId() ?? user.organizationId;
  });

  readonly tenantOrganization = computed(() => {
    const orgId = this.tenantId();
    if (!orgId) return null;
    return this.mockApi.organizations().find((org) => org.id === orgId) ?? null;
  });

  readonly tenantApis = computed(() => {
    const orgId = this.tenantId();
    return orgId ? this.mockApi.apis().filter((api) => api.organizationId === orgId) : [];
  });

  readonly tenantIncidents = computed(() => {
    const orgId = this.tenantId();
    return orgId ? this.mockApi.incidents().filter((incident) => incident.organizationId === orgId) : [];
  });

  readonly tenantUsers = computed(() => {
    const orgId = this.tenantId();
    return orgId ? this.mockApi.users().filter((user) => user.organizationId === orgId) : [];
  });

  readonly tenantNotifications = computed(() => {
    const orgId = this.tenantId();
    return orgId ? this.mockApi.notifications().filter((channel) => channel.organizationId === orgId) : [];
  });
}
