import { Component, computed, inject } from '@angular/core';
import { Role } from '../core/models/domain.models';
import { MockApiService } from '../core/services/mock-api.service';
import { TenantContextService } from '../core/services/tenant-context.service';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    <h2 class="text-2xl font-semibold">Usuários da Organização</h2>
    <div class="mt-4 space-y-2">
      @for (user of users(); track user.id) {
        <div class="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
          <div>
            <p>{{ user.name }}</p>
            <p class="text-sm text-slate-400">{{ user.email }}</p>
          </div>
          <div class="flex items-center gap-2">
            <app-status-badge [text]="roleLabel(user.role)" tone="neutral" />
            <button (click)="toggleUser(user.id)" class="rounded bg-slate-800 px-2 py-1 text-xs hover:bg-slate-700">
              {{ user.active ? 'Desativar' : 'Ativar' }}
            </button>
          </div>
        </div>
      }
    </div>
  `
})
export class UsersPage {
  private readonly tenant = inject(TenantContextService);
  private readonly mockApi = inject(MockApiService);
  readonly users = computed(() => this.tenant.tenantUsers());

  roleLabel(role: Role): string {
    if (role === Role.SUPER_ADMIN) return 'Super Admin';
    if (role === Role.ADMIN) return 'Admin';
    return 'Usuário';
  }

  async toggleUser(userId: string): Promise<void> {
    await this.mockApi.toggleUserStatus(userId);
  }
}
