import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Role } from '../core/models/domain.models';
import { MockApiService } from '../core/services/mock-api.service';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [FormsModule, StatusBadgeComponent],
  template: `
    <h2 class="text-2xl font-semibold">Cadastro de Admins por Organização</h2>

    <div class="mt-4 grid gap-2 rounded-xl border border-slate-800 bg-slate-900 p-4 md:grid-cols-4">
      <select [(ngModel)]="organizationId" class="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm">
        @for (org of mockApi.organizations(); track org.id) {
          <option [value]="org.id">{{ org.name }}</option>
        }
      </select>
      <input [(ngModel)]="name" class="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" placeholder="Nome do admin" />
      <input [(ngModel)]="email" class="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" placeholder="Email do admin" />
      <button (click)="createAdmin()" class="rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-900 hover:bg-cyan-400">Criar admin</button>
    </div>

    <div class="mt-4 space-y-2">
      @for (user of adminUsers(); track user.id) {
        <div class="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3 text-sm">
          <div>
            <p>{{ user.name }}</p>
            <p class="text-slate-400">{{ user.email }}</p>
          </div>
          <app-status-badge [text]="user.active ? 'Ativo' : 'Inativo'" [tone]="user.active ? 'success' : 'danger'" />
        </div>
      }
    </div>
  `
})
export class OrgAdminsPage {
  readonly mockApi = inject(MockApiService);
  organizationId = this.mockApi.organizations()[0]?.id ?? '';
  name = '';
  email = '';

  adminUsers = () => this.mockApi.users().filter((user) => user.role === Role.ADMIN);

  async createAdmin(): Promise<void> {
    if (!this.organizationId || !this.name.trim() || !this.email.trim()) return;
    await this.mockApi.createOrgAdmin(this.organizationId, this.name.trim(), this.email.trim());
    this.name = '';
    this.email = '';
  }
}
