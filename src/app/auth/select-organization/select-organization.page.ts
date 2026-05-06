import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStoreService } from '../../core/services/auth-store.service';
import { MockApiService } from '../../core/services/mock-api.service';

@Component({
  standalone: true,
  template: `
    <div class="flex min-h-screen items-center justify-center px-6">
      <div class="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur">
        <h1 class="text-2xl font-semibold">Selecionar organização</h1>
        <p class="mt-1 text-sm text-slate-400">Escolha uma organização autorizada para continuar.</p>
        <div class="mt-5 space-y-2">
          @for (org of allowedOrganizations(); track org.id) {
            <button (click)="select(org.id)" class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-left hover:bg-slate-900">
              <p class="font-medium">{{ org.name }}</p>
              <p class="text-xs text-slate-400">{{ org.slug }}</p>
            </button>
          }
        </div>
        @if (error()) { <p class="mt-3 text-sm text-rose-300">{{ error() }}</p> }
        <button (click)="logout()" class="mt-4 rounded-lg border border-slate-700 px-3 py-2 text-sm">Sair</button>
      </div>
    </div>
  `
})
export class SelectOrganizationPage {
  private readonly authStore = inject(AuthStoreService);
  private readonly mockApi = inject(MockApiService);
  private readonly router = inject(Router);
  readonly error = signal('');

  readonly allowedOrganizations = computed(() => {
    const user = this.authStore.currentUser();
    if (!user) return [];
    return this.mockApi.organizations().filter((org) => user.allowedOrganizationIds.includes(org.id));
  });

  select(organizationId: string): void {
    try {
      this.authStore.selectOrganization(organizationId);
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : 'Falha ao selecionar organização.');
    }
  }

  logout(): void {
    this.authStore.logout();
    this.router.navigateByUrl('/login');
  }
}
