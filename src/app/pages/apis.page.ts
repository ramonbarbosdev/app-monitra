import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiEnvironment, ApiStatus, HttpMethod } from '../core/models/domain.models';
import { MockApiService } from '../core/services/mock-api.service';
import { PermissionService } from '../core/services/permission.service';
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
    RouterLink,
    PageHeaderComponent,
    FilterPanelComponent,
    StatusBadgeComponent,
    EmptyStateComponent,
    DataTableComponent,
    SkeletonCardComponent
  ],
  template: `
    <app-page-header
      title="APIs monitoradas"
      subtitle="Filtros em tempo real por status, ambiente, método e performance"
    >
      @if (permissionService.canManageApis()) {
        <button
          (click)="addApi()"
          class="rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-900 hover:bg-cyan-400"
        >
          Nova API
        </button>
      }
    </app-page-header>

    <app-filter-panel>
      <input [ngModel]="nameFilter()" (ngModelChange)="nameFilter.set($event)" placeholder="Buscar por nome" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm" />
      <select [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Status: todos</option>
        <option [value]="ApiStatus.ONLINE">ONLINE</option>
        <option [value]="ApiStatus.WARNING">WARNING</option>
        <option [value]="ApiStatus.OFFLINE">OFFLINE</option>
      </select>
      <select [ngModel]="environmentFilter()" (ngModelChange)="environmentFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Ambiente: todos</option>
        <option [value]="ApiEnvironment.PRODUCAO">PRODUCAO</option>
        <option [value]="ApiEnvironment.HOMOLOGACAO">HOMOLOGACAO</option>
        <option [value]="ApiEnvironment.DESENVOLVIMENTO">DESENVOLVIMENTO</option>
      </select>
      <select [ngModel]="methodFilter()" (ngModelChange)="methodFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Método: todos</option>
        <option [value]="HttpMethod.GET">GET</option>
        <option [value]="HttpMethod.POST">POST</option>
        <option [value]="HttpMethod.PUT">PUT</option>
        <option [value]="HttpMethod.DELETE">DELETE</option>
      </select>
      <input [ngModel]="minResponseFilter()" (ngModelChange)="onMinResponseChange($event)" type="number" placeholder="Latência mínima (ms)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm" />
      <input [ngModel]="maxResponseFilter()" (ngModelChange)="onMaxResponseChange($event)" type="number" placeholder="Latência máxima (ms)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm" />
      <select [ngModel]="activeFilter()" (ngModelChange)="activeFilter.set($event)" class="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm">
        <option value="all">Atividade: todos</option>
        <option value="true">Ativo</option>
        <option value="false">Inativo</option>
      </select>
      <button (click)="resetFilters()" class="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm hover:bg-slate-800">Limpar filtros</button>
    </app-filter-panel>

    @if (loading()) {
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (_ of [1,2,3,4,5,6]; track $index) { <app-skeleton-card /> }
      </div>
    } @else if (!filteredApis().length) {
      <app-empty-state title="Nenhuma API encontrada" description="Ajuste os filtros para encontrar APIs monitoradas." />
    } @else {
      <app-data-table>
        <thead class="bg-slate-900/80 text-slate-300">
          <tr>
            <th class="p-3">API</th>
            <th class="p-3">Status</th>
            <th class="p-3">Ambiente</th>
            <th class="p-3">Método</th>
            <th class="p-3">Latência</th>
            <th class="p-3">Ativo</th>
            <th class="p-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (api of filteredApis(); track api.id) {
            <tr class="border-t border-slate-800/90 transition hover:bg-slate-900/30">
              <td class="p-3">
                <p class="font-medium">{{ api.name }}</p>
                <p class="text-xs text-slate-400">{{ api.endpoint }}</p>
              </td>
              <td class="p-3"><app-status-badge [text]="api.status.toUpperCase()" [tone]="statusTone(api.status)" /></td>
              <td class="p-3 text-slate-300">{{ api.environment }}</td>
              <td class="p-3 text-slate-300">{{ api.method }}</td>
              <td class="p-3 text-slate-300">{{ api.responseTimeMs }}ms</td>
              <td class="p-3"><app-status-badge [text]="api.active ? 'Ativo' : 'Inativo'" [tone]="api.active ? 'success' : 'neutral'" /></td>
              <td class="p-3">
                <a [routerLink]="['/app/org/apis', api.id]" class="rounded bg-slate-800 px-2 py-1 text-xs hover:bg-slate-700">Detalhes</a>
                <button
                  (click)="remove(api.id)"
                  [disabled]="!permissionService.canManageApis()"
                  class="ml-2 rounded px-2 py-1 text-xs"
                  [class]="permissionService.canManageApis() ? 'bg-rose-500/20 text-rose-200 hover:bg-rose-500/30' : 'cursor-not-allowed bg-slate-800 text-slate-500'"
                >
                  Remover
                </button>
              </td>
            </tr>
          }
        </tbody>
      </app-data-table>
    }
  `
})
export class ApisPage {
  protected readonly ApiStatus = ApiStatus;
  protected readonly ApiEnvironment = ApiEnvironment;
  protected readonly HttpMethod = HttpMethod;

  readonly permissionService = inject(PermissionService);
  private readonly tenant = inject(TenantContextService);
  private readonly mockApi = inject(MockApiService);
  readonly loading = signal(true);

  readonly apis = computed(() => this.tenant.tenantApis());
  readonly filteredApis = computed(() => {
    return this.apis().filter((api) => {
      const nameOk = api.name.toLowerCase().includes(this.nameFilter().toLowerCase().trim());
      const statusOk = this.statusFilter() === 'all' || api.status === this.statusFilter();
      const envOk = this.environmentFilter() === 'all' || api.environment === this.environmentFilter();
      const methodOk = this.methodFilter() === 'all' || api.method === this.methodFilter();
      const activeOk =
        this.activeFilter() === 'all' ||
        (this.activeFilter() === 'true' ? api.active : !api.active);
      const minOk = this.minResponseFilter() === null || api.responseTimeMs >= this.minResponseFilter()!;
      const maxOk = this.maxResponseFilter() === null || api.responseTimeMs <= this.maxResponseFilter()!;
      return nameOk && statusOk && envOk && methodOk && activeOk && minOk && maxOk;
    });
  });

  readonly nameFilter = signal('');
  readonly statusFilter = signal<ApiStatus | 'all'>('all');
  readonly environmentFilter = signal<ApiEnvironment | 'all'>('all');
  readonly methodFilter = signal<HttpMethod | 'all'>('all');
  readonly minResponseFilter = signal<number | null>(null);
  readonly maxResponseFilter = signal<number | null>(null);
  readonly activeFilter = signal<'all' | 'true' | 'false'>('all');

  constructor() {
    setTimeout(() => this.loading.set(false), 420);
  }

  async addApi(): Promise<void> {
    const organizationId = this.tenant.tenantId();
    if (!organizationId || !this.permissionService.canManageApis()) return;
    await this.mockApi.addApi(organizationId, 'Nova API mock', 'https://nova-api.mock.io');
  }

  async remove(id: string): Promise<void> {
    if (!this.permissionService.canManageApis()) return;
    await this.mockApi.removeApi(id);
  }

  resetFilters(): void {
    this.nameFilter.set('');
    this.statusFilter.set('all');
    this.environmentFilter.set('all');
    this.methodFilter.set('all');
    this.minResponseFilter.set(null);
    this.maxResponseFilter.set(null);
    this.activeFilter.set('all');
  }

  onMinResponseChange(value: string): void {
    this.minResponseFilter.set(value === '' ? null : Number(value));
  }

  onMaxResponseChange(value: string): void {
    this.maxResponseFilter.set(value === '' ? null : Number(value));
  }

  statusTone(status: ApiStatus): 'success' | 'warning' | 'danger' {
    if (status === ApiStatus.ONLINE) return 'success';
    if (status === ApiStatus.WARNING) return 'warning';
    return 'danger';
  }
}
