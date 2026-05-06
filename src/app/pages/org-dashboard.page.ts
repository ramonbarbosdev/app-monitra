import { Component, computed, inject, signal } from '@angular/core';
import { ApiStatus, IncidentStatus } from '../core/models/domain.models';
import { TenantContextService } from '../core/services/tenant-context.service';
import { EmptyStateComponent } from '../shared/ui/empty-state.component';
import { MetricCardComponent } from '../shared/ui/metric-card.component';
import { PageHeaderComponent } from '../shared/ui/page-header.component';
import { SkeletonCardComponent } from '../shared/ui/skeleton-card.component';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [
    MetricCardComponent,
    PageHeaderComponent,
    StatusBadgeComponent,
    EmptyStateComponent,
    SkeletonCardComponent
  ],
  template: `
    <app-page-header
      title="Dashboard da organização"
      subtitle="Visão consolidada de disponibilidade, latência e incidentes"
    />

    @if (loading()) {
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        @for (_ of [1,2,3,4,5,6,7,8]; track $index) { <app-skeleton-card /> }
      </div>
    } @else {
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <app-metric-card label="Status geral" [value]="overallStatus()" [valueClass]="overallStatusClass()" [sparkline]="[92,94,93,95,96,96,97]" />
        <app-metric-card label="APIs online" [value]="onlineCount()" valueClass="text-emerald-300" [sparkline]="[3,3,2,3,3,4,4]" />
        <app-metric-card label="APIs instáveis" [value]="warningCount()" valueClass="text-amber-300" [sparkline]="[0,1,1,1,2,1,1]" />
        <app-metric-card label="APIs offline" [value]="offlineCount()" valueClass="text-rose-300" [sparkline]="[1,1,1,0,1,1,0]" />
        <app-metric-card label="Incidentes ativos" [value]="activeIncidents()" valueClass="text-amber-300" [sparkline]="[4,3,3,2,2,2,1]" />
        <app-metric-card label="Tempo de resposta médio" [value]="avgLatency() + 'ms'" [sparkline]="[430,410,380,350,330,300,280]" />
        <app-metric-card label="Disponibilidade média" [value]="avgUptime() + '%'" [sparkline]="[96,96.4,96.9,97.2,97.1,97.4,97.8]" />
        <app-metric-card label="Última verificação" [value]="lastCheckLabel()" [sparkline]="[1,1,1,1,1,1,1]" />
      </div>

      <div class="mt-6 grid gap-4 xl:grid-cols-3">
        <section class="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4 xl:col-span-2">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-300">APIs críticas</h3>
          @if (criticalApis().length) {
            <div class="mt-3 space-y-2">
              @for (api of criticalApis(); track api.id) {
                <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                  <div>
                    <p class="font-medium text-slate-100">{{ api.name }}</p>
                    <p class="text-xs text-slate-400">{{ api.endpoint }}</p>
                  </div>
                  <app-status-badge [text]="api.status" [tone]="api.status === 'offline' ? 'danger' : 'warning'" />
                </div>
              }
            </div>
          } @else {
            <div class="mt-3"><app-empty-state title="Nenhuma API crítica" description="Não há APIs warning/offline no momento." /></div>
          }
        </section>

        <section class="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-300">Saúde geral</h3>
          <div class="mt-4 space-y-3">
            <div class="h-2 rounded-full bg-slate-800">
              <div class="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" [style.width.%]="healthScore()"></div>
            </div>
            <p class="text-2xl font-semibold">{{ healthScore() }}%</p>
            <p class="text-sm text-slate-400">Baseado em disponibilidade, latência e incidentes ativos.</p>
          </div>
        </section>
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-2">
        <section class="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-300">Incidentes recentes</h3>
          <div class="mt-3 space-y-2">
            @for (incident of recentIncidents(); track incident.id) {
              <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                <div>
                  <p class="font-medium">{{ incident.title }}</p>
                  <p class="text-xs text-slate-400">{{ incident.startedAt }}</p>
                </div>
                <app-status-badge [text]="incident.severity" [tone]="incident.status === IncidentStatus.ABERTO ? 'danger' : 'neutral'" />
              </div>
            }
          </div>
        </section>

        <section class="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-300">Timeline de status (24h)</h3>
          <svg class="mt-4 h-36 w-full" viewBox="0 0 280 120" preserveAspectRatio="none">
            <polyline fill="none" stroke="#22d3ee" stroke-width="2" points="0,70 40,65 80,68 120,54 160,50 200,46 240,42 280,38" />
            <polyline fill="none" stroke="#34d399" stroke-width="2" points="0,90 40,88 80,84 120,82 160,80 200,76 240,70 280,66" />
            <polyline fill="none" stroke="#f43f5e" stroke-width="2" points="0,25 40,22 80,28 120,26 160,22 200,20 240,18 280,16" />
          </svg>
        </section>
      </div>
    }
  `
})
export class OrgDashboardPage {
  protected readonly IncidentStatus = IncidentStatus;
  private readonly tenant = inject(TenantContextService);
  readonly loading = signal(true);
  readonly apis = computed(() => this.tenant.tenantApis());
  readonly incidents = computed(() => this.tenant.tenantIncidents());

  constructor() {
    setTimeout(() => this.loading.set(false), 450);
  }

  readonly onlineCount = computed(() => this.apis().filter((api) => api.status === ApiStatus.ONLINE).length);
  readonly warningCount = computed(() => this.apis().filter((api) => api.status === ApiStatus.WARNING).length);
  readonly offlineCount = computed(() => this.apis().filter((api) => api.status === ApiStatus.OFFLINE).length);
  readonly activeIncidents = computed(() => this.incidents().filter((item) => item.status === IncidentStatus.ABERTO).length);
  readonly avgLatency = computed(() => Math.round(this.apis().reduce((sum, api) => sum + api.responseTimeMs, 0) / Math.max(this.apis().length, 1)));
  readonly avgUptime = computed(() => (this.apis().reduce((sum, api) => sum + api.uptime, 0) / Math.max(this.apis().length, 1)).toFixed(2));
  readonly lastCheckLabel = computed(() => {
    const latest = this.apis().map((api) => Date.parse(api.lastCheckAt)).sort((a, b) => b - a)[0];
    return latest ? new Date(latest).toLocaleTimeString('pt-BR') : '-';
  });
  readonly criticalApis = computed(() => this.apis().filter((api) => api.status !== ApiStatus.ONLINE).slice(0, 5));
  readonly recentIncidents = computed(() => this.incidents().slice(0, 5));
  readonly healthScore = computed(() => Math.max(0, Math.min(100, Math.round(Number(this.avgUptime()) - this.activeIncidents() * 3 - this.offlineCount() * 2))));
  readonly overallStatus = computed(() => (this.offlineCount() > 0 ? 'Degradado' : this.warningCount() > 0 ? 'Estável com alertas' : 'Saudável'));

  overallStatusClass(): string {
    if (this.offlineCount() > 0) return 'text-rose-300';
    if (this.warningCount() > 0) return 'text-amber-300';
    return 'text-emerald-300';
  }
}
