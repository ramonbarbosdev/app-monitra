import { Injectable, signal } from '@angular/core';
import { APIS, INCIDENTS, NOTIFICATIONS, ORGANIZATIONS, USERS } from '../mock/mock-data';
import { ApiEnvironment, ApiStatus, AppUser, HttpMethod, Incident, MonitoredApi, NotificationChannel, Organization, Role } from '../models/domain.models';

@Injectable({ providedIn: 'root' })
export class MockApiService {
  private readonly organizationsState = signal<Organization[]>(ORGANIZATIONS);
  private readonly usersState = signal<AppUser[]>(USERS);
  private readonly apisState = signal<MonitoredApi[]>(APIS);
  private readonly incidentsState = signal<Incident[]>(INCIDENTS);
  private readonly notificationsState = signal<NotificationChannel[]>(NOTIFICATIONS);

  readonly organizations = this.organizationsState.asReadonly();
  readonly users = this.usersState.asReadonly();
  readonly apis = this.apisState.asReadonly();
  readonly incidents = this.incidentsState.asReadonly();
  readonly notifications = this.notificationsState.asReadonly();

  private async delay<T>(data: T): Promise<T> {
    await new Promise((resolve) => setTimeout(resolve, 120));
    return data;
  }

  loginByEmail(email: string): Promise<AppUser | undefined> {
    return this.delay(this.usersState().find((user) => user.email.toLowerCase() === email.trim().toLowerCase()));
  }

  listOrganizations(): Promise<Organization[]> {
    return this.delay(this.organizationsState());
  }

  listUsers(): Promise<AppUser[]> {
    return this.delay(this.usersState());
  }

  listApis(): Promise<MonitoredApi[]> {
    return this.delay(this.apisState());
  }

  listIncidents(): Promise<Incident[]> {
    return this.delay(this.incidentsState());
  }

  listNotifications(): Promise<NotificationChannel[]> {
    return this.delay(this.notificationsState());
  }

  addOrganization(name: string): Promise<void> {
    const id = `org-${Date.now()}`;
    this.organizationsState.update((items) => [
      { id, name, slug: name.toLowerCase().replaceAll(' ', '-'), active: true, monitoredApis: 0 },
      ...items
    ]);
    return this.delay(undefined);
  }

  toggleOrganizationStatus(id: string): Promise<void> {
    this.organizationsState.update((items) => items.map((org) => (org.id === id ? { ...org, active: !org.active } : org)));
    return this.delay(undefined);
  }

  createOrgAdmin(organizationId: string, name: string, email: string): Promise<void> {
    this.usersState.update((items) => [
      { id: `u-${Date.now()}`, name, email, role: Role.ADMIN, organizationId, allowedOrganizationIds: [organizationId], active: true },
      ...items
    ]);
    return this.delay(undefined);
  }

  createOrganizationWithAdmin(params: {
    organizationName: string;
    adminName: string;
    adminEmail: string;
  }): Promise<{ organizationId: string; adminUserId: string }> {
    const organizationId = `org-${Date.now()}`;
    const adminUserId = `u-${Date.now()}-admin`;
    this.organizationsState.update((items) => [
      {
        id: organizationId,
        name: params.organizationName,
        slug: params.organizationName.toLowerCase().replaceAll(' ', '-'),
        active: true,
        monitoredApis: 0
      },
      ...items
    ]);
    this.usersState.update((items) => [
      {
        id: adminUserId,
        name: params.adminName,
        email: params.adminEmail,
        role: Role.ADMIN,
        organizationId,
        allowedOrganizationIds: [organizationId],
        active: true
      },
      ...items
    ]);
    return this.delay({ organizationId, adminUserId });
  }

  toggleUserStatus(userId: string): Promise<void> {
    this.usersState.update((items) => items.map((user) => (user.id === userId ? { ...user, active: !user.active } : user)));
    return this.delay(undefined);
  }

  addApi(organizationId: string, name: string, endpoint: string): Promise<void> {
    this.apisState.update((items) => [
      {
        id: `api-${Date.now()}`,
        organizationId,
        name,
        endpoint,
        status: ApiStatus.ONLINE,
        environment: ApiEnvironment.DESENVOLVIMENTO,
        method: HttpMethod.GET,
        active: true,
        responseTimeMs: 140,
        uptime: 99.9,
        lastCheckAt: new Date().toISOString()
      },
      ...items
    ]);
    return this.delay(undefined);
  }

  removeApi(apiId: string): Promise<void> {
    this.apisState.update((items) => items.filter((api) => api.id !== apiId));
    return this.delay(undefined);
  }

  toggleChannel(channelId: string): Promise<void> {
    this.notificationsState.update((items) => items.map((ch) => (ch.id === channelId ? { ...ch, active: !ch.active } : ch)));
    return this.delay(undefined);
  }
}
