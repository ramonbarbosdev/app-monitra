import {
  ApiEnvironment,
  ApiStatus,
  AppUser,
  HttpMethod,
  Incident,
  IncidentStatus,
  IncidentSeverity,
  MonitoredApi,
  NotificationChannel,
  NotificationChannelType,
  Organization,
  Role
} from '../models/domain.models';

export const ORGANIZATIONS: Organization[] = [
  { id: 'org-1', name: 'Acme Logistics', slug: 'acme-logistics', active: true, monitoredApis: 4 },
  { id: 'org-2', name: 'Zen Payments', slug: 'zen-payments', active: true, monitoredApis: 3 },
  { id: 'org-3', name: 'Nova Health', slug: 'nova-health', active: false, monitoredApis: 2 }
];

export const USERS: AppUser[] = [
  { id: 'u-1', name: 'Root Operator', email: 'root@watchtower.com', role: Role.SUPER_ADMIN, organizationId: null, allowedOrganizationIds: [], active: true },
  { id: 'u-2', name: 'Acme Admin', email: 'admin@acme.com', role: Role.ADMIN, organizationId: 'org-1', allowedOrganizationIds: ['org-1'], active: true },
  { id: 'u-3', name: 'Multi Admin', email: 'multiadmin@watchtower.com', role: Role.ADMIN, organizationId: 'org-1', allowedOrganizationIds: ['org-1', 'org-2'], active: true },
  { id: 'u-4', name: 'Acme User', email: 'user@acme.com', role: Role.USER, organizationId: 'org-1', allowedOrganizationIds: ['org-1'], active: true }
];

export const APIS: MonitoredApi[] = [
  { id: 'api-1', organizationId: 'org-1', name: 'Order Gateway', endpoint: 'https://api.acme.io/orders', status: ApiStatus.ONLINE, environment: ApiEnvironment.PRODUCAO, method: HttpMethod.GET, active: true, responseTimeMs: 120, uptime: 99.98, lastCheckAt: '2026-05-05T22:38:00Z' },
  { id: 'api-2', organizationId: 'org-1', name: 'Auth Service', endpoint: 'https://api.acme.io/auth', status: ApiStatus.WARNING, environment: ApiEnvironment.PRODUCAO, method: HttpMethod.POST, active: true, responseTimeMs: 810, uptime: 98.1, lastCheckAt: '2026-05-05T22:39:00Z' },
  { id: 'api-3', organizationId: 'org-1', name: 'Webhook Intake', endpoint: 'https://hooks.acme.io/in', status: ApiStatus.OFFLINE, environment: ApiEnvironment.HOMOLOGACAO, method: HttpMethod.POST, active: true, responseTimeMs: 0, uptime: 92.4, lastCheckAt: '2026-05-05T22:37:00Z' },
  { id: 'api-4', organizationId: 'org-1', name: 'Tracking Sync', endpoint: 'https://api.acme.io/tracking', status: ApiStatus.ONLINE, environment: ApiEnvironment.DESENVOLVIMENTO, method: HttpMethod.PUT, active: false, responseTimeMs: 180, uptime: 96.7, lastCheckAt: '2026-05-05T22:35:00Z' },
  { id: 'api-5', organizationId: 'org-2', name: 'Payments Core', endpoint: 'https://api.zen.io/payments', status: ApiStatus.ONLINE, environment: ApiEnvironment.PRODUCAO, method: HttpMethod.POST, active: true, responseTimeMs: 95, uptime: 99.99, lastCheckAt: '2026-05-05T22:39:00Z' },
  { id: 'api-6', organizationId: 'org-2', name: 'Risk Analyzer', endpoint: 'https://api.zen.io/risk', status: ApiStatus.WARNING, environment: ApiEnvironment.HOMOLOGACAO, method: HttpMethod.GET, active: true, responseTimeMs: 470, uptime: 97.3, lastCheckAt: '2026-05-05T22:37:00Z' },
  { id: 'api-7', organizationId: 'org-2', name: 'Settlement API', endpoint: 'https://api.zen.io/settle', status: ApiStatus.OFFLINE, environment: ApiEnvironment.PRODUCAO, method: HttpMethod.DELETE, active: true, responseTimeMs: 0, uptime: 90.2, lastCheckAt: '2026-05-05T22:36:00Z' }
];

export const INCIDENTS: Incident[] = [
  { id: 'inc-1', organizationId: 'org-1', apiId: 'api-3', title: 'Timeout prolongado', environment: ApiEnvironment.HOMOLOGACAO, status: IncidentStatus.ABERTO, severity: IncidentSeverity.CRITICA, startedAt: '2026-05-05 09:12', resolvedAt: null },
  { id: 'inc-2', organizationId: 'org-1', apiId: 'api-2', title: 'Aumento de latência', environment: ApiEnvironment.PRODUCAO, status: IncidentStatus.ABERTO, severity: IncidentSeverity.ALTA, startedAt: '2026-05-05 08:40', resolvedAt: null },
  { id: 'inc-3', organizationId: 'org-1', apiId: 'api-1', title: 'Pico intermitente de erro 429', environment: ApiEnvironment.PRODUCAO, status: IncidentStatus.RESOLVIDO, severity: IncidentSeverity.MEDIA, startedAt: '2026-05-04 21:10', resolvedAt: '2026-05-04 22:05' },
  { id: 'inc-4', organizationId: 'org-2', apiId: 'api-7', title: 'Erro 503 recorrente', environment: ApiEnvironment.PRODUCAO, status: IncidentStatus.ABERTO, severity: IncidentSeverity.ALTA, startedAt: '2026-05-05 06:10', resolvedAt: null }
];

export const NOTIFICATIONS: NotificationChannel[] = [
  { id: 'n-1', organizationId: 'org-1', type: NotificationChannelType.EMAIL, target: 'ops@acme.io', active: true },
  { id: 'n-2', organizationId: 'org-1', type: NotificationChannelType.SLACK, target: '#incidentes-acme', active: true },
  { id: 'n-3', organizationId: 'org-2', type: NotificationChannelType.WEBHOOK, target: 'https://zen.io/hooks/watchtower', active: false }
];
