import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiEnvironment, IncidentSeverity, IncidentStatus, TimeRange } from '../core/models/domain.models';
import { TenantContextService } from '../core/services/tenant-context.service';
import { DataTableComponent } from '../shared/ui/data-table.component';
import { EmptyStateComponent } from '../shared/ui/empty-state.component';
import { FilterPanelComponent } from '../shared/ui/filter-panel.component';
import { PageHeaderComponent } from '../shared/ui/page-header.component';
import { SkeletonCardComponent } from '../shared/ui/skeleton-card.component';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    PageHeaderComponent,
    FilterPanelComponent,
    DataTableComponent,
    StatusBadgeComponent,
    EmptyStateComponent,
    SkeletonCardComponent
  ],
  template: `
    <app-page-header title="Incidentes" subtitle="Acompanhe incidentes com filtros por API, status, severidade, período e ambiente" />

    <app-filter-panel>
      <select [ngModel]="apiFilter()" (ngModelChange)="apiFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">API: todas</option>
        @for (api of apiOptions(); track api.id) {
          <option [value]="api.id">{{ api.name }}</option>
        }
      </select>
      <select [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Status: todos</option>
        <option [value]="IncidentStatus.ABERTO">ABERTO</option>
        <option [value]="IncidentStatus.RESOLVIDO">RESOLVIDO</option>
      </select>
      <select [ngModel]="severityFilter()" (ngModelChange)="severityFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Severidade: todas</option>
        <option [value]="IncidentSeverity.BAIXA">BAIXA</option>
        <option [value]="IncidentSeverity.MEDIA">MEDIA</option>
        <option [value]="IncidentSeverity.ALTA">ALTA</option>
        <option [value]="IncidentSeverity.CRITICA">CRITICA</option>
      </select>
      <select [ngModel]="timeRangeFilter()" (ngModelChange)="timeRangeFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option [value]="TimeRange.LAST_24H">Período: 24h</option>
        <option [value]="TimeRange.LAST_7D">Período: 7 dias</option>
        <option [value]="TimeRange.LAST_30D">Período: 30 dias</option>
      </select>
      <select [ngModel]="environmentFilter()" (ngModelChange)="environmentFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Ambiente: todos</option>
        <option [value]="ApiEnvironment.PRODUCAO">PRODUCAO</option>
        <option [value]="ApiEnvironment.HOMOLOGACAO">HOMOLOGACAO</option>
        <option [value]="ApiEnvironment.DESENVOLVIMENTO">DESENVOLVIMENTO</option>
      </select>
      <button (click)="resetFilters()" class="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm hover:bg-slate-800">Limpar filtros</button>
    </app-filter-panel>

    @if (loading()) {
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (_ of [1,2,3,4,5,6]; track $index) { <app-skeleton-card /> }
      </div>
    } @else if (!filteredIncidents().length) {
      <app-empty-state title="Nenhum incidente encontrado" description="Tente ajustar os filtros selecionados." />
    } @else {
      <app-data-table>
        <thead class="bg-slate-900/80 text-slate-300">
          <tr>
            <th class="p-3">Incidente</th>
            <th class="p-3">API</th>
            <th class="p-3">Status</th>
            <th class="p-3">Severidade</th>
            <th class="p-3">Ambiente</th>
            <th class="p-3">Início</th>
          </tr>
        </thead>
        <tbody>
          @for (incident of filteredIncidents(); track incident.id) {
            <tr class="border-t border-slate-800/90 transition hover:bg-slate-900/30">
              <td class="p-3 font-medium">{{ incident.title }}</td>
              <td class="p-3 text-slate-300">{{ apiNameById(incident.apiId) }}</td>
              <td class="p-3"><app-status-badge [text]="incident.status" [tone]="incident.status === IncidentStatus.ABERTO ? 'danger' : 'neutral'" /></td>
              <td class="p-3"><app-status-badge [text]="incident.severity" [tone]="severityTone(incident.severity)" /></td>
              <td class="p-3 text-slate-300">{{ incident.environment }}</td>
              <td class="p-3 text-slate-400">{{ incident.startedAt }}</td>
            </tr>
          }
        </tbody>
      </app-data-table>
    }
  `
})
export class IncidentsPage {
  protected readonly IncidentStatus = IncidentStatus;
  protected readonly IncidentSeverity = IncidentSeverity;
  protected readonly ApiEnvironment = ApiEnvironment;
  protected readonly TimeRange = TimeRange;

  private readonly tenant = inject(TenantContextService);
  readonly loading = signal(true);
  readonly incidents = computed(() => this.tenant.tenantIncidents());
  readonly apiOptions = computed(() => this.tenant.tenantApis());

  readonly apiFilter = signal<string | 'all'>('all');
  readonly statusFilter = signal<IncidentStatus | 'all'>('all');
  readonly severityFilter = signal<IncidentSeverity | 'all'>('all');
  readonly timeRangeFilter = signal<TimeRange>(TimeRange.LAST_24H);
  readonly environmentFilter = signal<ApiEnvironment | 'all'>('all');

  readonly filteredIncidents = computed(() => {
    const threshold = this.getThresholdDate(this.timeRangeFilter());
    return this.incidents().filter((incident) => {
      const apiOk = this.apiFilter() === 'all' || incident.apiId === this.apiFilter();
      const statusOk = this.statusFilter() === 'all' || incident.status === this.statusFilter();
      const severityOk = this.severityFilter() === 'all' || incident.severity === this.severityFilter();
      const envOk = this.environmentFilter() === 'all' || incident.environment === this.environmentFilter();
      const periodOk = Date.parse(incident.startedAt.replace(' ', 'T')) >= threshold;
      return apiOk && statusOk && severityOk && envOk && periodOk;
    });
  });

  constructor() {
    setTimeout(() => this.loading.set(false), 430);
  }

  apiNameById(apiId: string): string {
    return this.apiOptions().find((api) => api.id === apiId)?.name ?? 'API desconhecida';
  }

  severityTone(severity: IncidentSeverity): 'danger' | 'warning' | 'neutral' {
    if (severity === IncidentSeverity.CRITICA || severity === IncidentSeverity.ALTA) return 'danger';
    if (severity === IncidentSeverity.MEDIA) return 'warning';
    return 'neutral';
  }

  resetFilters(): void {
    this.apiFilter.set('all');
    this.statusFilter.set('all');
    this.severityFilter.set('all');
    this.timeRangeFilter.set(TimeRange.LAST_24H);
    this.environmentFilter.set('all');
  }

  private getThresholdDate(range: TimeRange): number {
    const now = Date.now();
    if (range === TimeRange.LAST_7D) return now - 7 * 24 * 60 * 60 * 1000;
    if (range === TimeRange.LAST_30D) return now - 30 * 24 * 60 * 60 * 1000;
    return now - 24 * 60 * 60 * 1000;
  }
}
