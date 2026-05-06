import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MockApiService } from '../core/services/mock-api.service';
import { StatusBadgeComponent } from '../shared/ui/status-badge.component';

@Component({
  standalone: true,
  imports: [FormsModule, StatusBadgeComponent],
  template: `
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-2xl font-semibold">Organizações</h2>
      <div class="flex gap-2">
        <input [(ngModel)]="newOrg" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" placeholder="Nova organização" />
        <button (click)="createOrg()" class="rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-900 hover:bg-cyan-400">Cadastrar</button>
      </div>
    </div>

    <div class="mt-4 overflow-hidden rounded-xl border border-slate-800">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-900 text-slate-300">
          <tr>
            <th class="p-3">Nome</th><th class="p-3">Slug</th><th class="p-3">Status</th><th class="p-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (org of mockApi.organizations(); track org.id) {
            <tr class="border-t border-slate-800 bg-slate-950/40">
              <td class="p-3">{{ org.name }}</td>
              <td class="p-3 text-slate-400">{{ org.slug }}</td>
              <td class="p-3">
                <app-status-badge [text]="org.active ? 'Ativa' : 'Inativa'" [tone]="org.active ? 'success' : 'danger'" />
              </td>
              <td class="p-3">
                <button (click)="toggleOrganization(org.id)" class="rounded bg-slate-800 px-2 py-1 text-xs hover:bg-slate-700">
                  {{ org.active ? 'Desativar' : 'Ativar' }}
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class OrganizationsPage {
  readonly mockApi = inject(MockApiService);
  newOrg = '';

  async createOrg(): Promise<void> {
    if (!this.newOrg.trim()) return;
    await this.mockApi.addOrganization(this.newOrg.trim());
    this.newOrg = '';
  }

  async toggleOrganization(id: string): Promise<void> {
    await this.mockApi.toggleOrganizationStatus(id);
  }
}
