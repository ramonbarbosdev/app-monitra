import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiStatus } from '../core/models/domain.models';
import { TenantContextService } from '../core/services/tenant-context.service';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [RouterLink, StatusBadgeComponent, DatePipe],
  template: `
    @if (api()) {
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-semibold">{{ api()!.name }}</h2>
          <p class="text-slate-400">{{ api()!.endpoint }}</p>
        </div>
        <app-status-badge [text]="api()!.status" [tone]="statusTone(api()!.status)" />
      </div>
      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <div class="rounded-xl border border-slate-800 bg-slate-900 p-4"><p class="text-slate-400">Uptime</p><p class="text-2xl">{{ api()!.uptime }}%</p></div>
        <div class="rounded-xl border border-slate-800 bg-slate-900 p-4"><p class="text-slate-400">Latência</p><p class="text-2xl">{{ api()!.responseTimeMs }}ms</p></div>
        <div class="rounded-xl border border-slate-800 bg-slate-900 p-4"><p class="text-slate-400">Último check</p><p class="text-2xl">{{ api()!.lastCheckAt | date: 'shortTime' }}</p></div>
      </div>
    } @else {
      <p>API não encontrada</p>
    }
    <a routerLink="/app/org/apis" class="mt-5 inline-block rounded bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700">Voltar</a>
  `
})
export class ApiDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly tenant = inject(TenantContextService);
  readonly api = computed(() => this.tenant.tenantApis().find((item) => item.id === (this.route.snapshot.paramMap.get('id') ?? '')));

  statusTone(status: ApiStatus): 'success' | 'warning' | 'danger' {
    if (status === ApiStatus.ONLINE) return 'success';
    if (status === ApiStatus.WARNING) return 'warning';
    return 'danger';
  }
}
