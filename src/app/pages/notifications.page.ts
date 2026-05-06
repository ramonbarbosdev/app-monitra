import { Component, computed, inject } from '@angular/core';
import { MockApiService } from '../core/services/mock-api.service';
import { TenantContextService } from '../core/services/tenant-context.service';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    <h2 class="text-2xl font-semibold">Configurações de Notificações</h2>
    <div class="mt-4 space-y-3">
      @for (channel of channels(); track channel.id) {
        <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div>
            <p class="font-medium">{{ channel.type }}</p>
            <p class="text-sm text-slate-400">{{ channel.target }}</p>
          </div>
          <button (click)="toggleChannel(channel.id)">
            <app-status-badge [text]="channel.active ? 'Ativo' : 'Inativo'" [tone]="channel.active ? 'success' : 'neutral'" />
          </button>
        </div>
      }
    </div>
  `
})
export class NotificationsPage {
  private readonly tenant = inject(TenantContextService);
  private readonly mockApi = inject(MockApiService);
  readonly channels = computed(() => this.tenant.tenantNotifications());

  async toggleChannel(channelId: string): Promise<void> {
    await this.mockApi.toggleChannel(channelId);
  }
}
