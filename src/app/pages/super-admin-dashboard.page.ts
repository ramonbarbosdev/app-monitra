import { Component, computed, inject } from '@angular/core';
import { ApiStatus } from '../core/models/domain.models';
import { MockApiService } from '../core/services/mock-api.service';
import { MetricCardComponent } from '../shared/ui/metric-card.component';

@Component({
  standalone: true,
  imports: [MetricCardComponent],
  template: `
    <h2 class="text-2xl font-semibold">Painel Super Admin</h2>
    <p class="mt-1 text-slate-400">Métricas globais sem exposição de dados internos sensíveis.</p>

    <div class="mt-6 grid gap-4 md:grid-cols-3">
      <app-metric-card label="Total de organizações" [value]="orgCount()" [sparkline]="[3,4,4,5,6,6,7]" />
      <app-metric-card label="Total de APIs monitoradas" [value]="apiCount()" [sparkline]="[9,10,11,11,12,13,14]" />
      <app-metric-card label="Orgs com APIs offline" [value]="orgsWithOffline()" valueClass="text-rose-300" [sparkline]="[1,1,2,2,3,2,2]" />
    </div>

    <div class="mt-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm text-cyan-100">
      Contexto global ativo: o perfil SUPER_ADMIN não navega por dados operacionais internos de cada organização.
    </div>
  `
})
export class SuperAdminDashboardPage {
  private readonly mockApi = inject(MockApiService);
  readonly orgCount = computed(() => this.mockApi.organizations().length);
  readonly apiCount = computed(() => this.mockApi.apis().length);
  readonly orgsWithOffline = computed(
    () => new Set(this.mockApi.apis().filter((api) => api.status === ApiStatus.OFFLINE).map((api) => api.organizationId)).size
  );
}
