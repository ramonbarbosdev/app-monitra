export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export enum ApiStatus {
  ONLINE = 'online',
  WARNING = 'warning',
  OFFLINE = 'offline'
}

export enum ApiEnvironment {
  PRODUCAO = 'PRODUCAO',
  HOMOLOGACAO = 'HOMOLOGACAO',
  DESENVOLVIMENTO = 'DESENVOLVIMENTO'
}

export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE'
}

export enum IncidentSeverity {
  BAIXA = 'BAIXA',
  MEDIA = 'MEDIA',
  ALTA = 'ALTA',
  CRITICA = 'CRITICA'
}

export enum IncidentStatus {
  ABERTO = 'ABERTO',
  RESOLVIDO = 'RESOLVIDO'
}

export enum NotificationChannelType {
  EMAIL = 'Email',
  SLACK = 'Slack',
  WEBHOOK = 'Webhook'
}

export enum TimeRange {
  LAST_24H = '24h',
  LAST_7D = '7d',
  LAST_30D = '30d'
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  active: boolean;
  monitoredApis: number;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  organizationId: string | null;
  allowedOrganizationIds: string[];
  active: boolean;
}

export interface MonitoredApi {
  id: string;
  organizationId: string;
  name: string;
  endpoint: string;
  status: ApiStatus;
  environment: ApiEnvironment;
  method: HttpMethod;
  active: boolean;
  responseTimeMs: number;
  uptime: number;
  lastCheckAt: string;
}

export interface Incident {
  id: string;
  organizationId: string;
  apiId: string;
  title: string;
  environment: ApiEnvironment;
  status: IncidentStatus;
  severity: IncidentSeverity;
  startedAt: string;
  resolvedAt: string | null;
}

export interface NotificationChannel {
  id: string;
  organizationId: string;
  type: NotificationChannelType;
  target: string;
  active: boolean;
}

export interface MenuItem {
  label: string;
  route: string;
  roles: Role[];
}

export interface ApiStatusFilter {
  status: ApiStatus | 'all';
  timeRange: TimeRange;
}

export interface IncidentFilter {
  severity: IncidentSeverity | 'all';
  timeRange: TimeRange;
}
