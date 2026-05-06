import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MenuItem, Role } from '../core/models/domain.models';
import { AuthStoreService } from '../core/services/auth-store.service';
import { TenantContextService } from '../core/services/tenant-context.service';

const SUPER_ADMIN_MENU: MenuItem[] = [
  { label: 'Dashboard Global', route: '/app/super-admin/dashboard', roles: [Role.SUPER_ADMIN] },
  { label: 'Organizações', route: '/app/super-admin/organizations', roles: [Role.SUPER_ADMIN] },
  { label: 'Admins', route: '/app/super-admin/admins', roles: [Role.SUPER_ADMIN] },
  { label: 'Configurações do Sistema', route: '/app/super-admin/system-settings', roles: [Role.SUPER_ADMIN] }
];

const ORG_MENU: MenuItem[] = [
  { label: 'Dashboard', route: '/app/org/dashboard', roles: [Role.ADMIN, Role.USER] },
  { label: 'APIs', route: '/app/org/apis', roles: [Role.ADMIN, Role.USER] },
  { label: 'Incidentes', route: '/app/org/incidents', roles: [Role.ADMIN, Role.USER] },
  { label: 'Usuários', route: '/app/org/users', roles: [Role.ADMIN] },
  { label: 'Notificações', route: '/app/org/notifications', roles: [Role.ADMIN] },
  { label: 'Configurações', route: '/app/org/settings', roles: [Role.ADMIN] }
];

@Component({
  selector: 'app-shell-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen text-slate-100">
      <div class="flex min-h-screen">
        <aside class="w-72 border-r border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur">
          <p class="text-xs uppercase tracking-[0.25em] text-cyan-300">app-monitra</p>
          <h1 class="mt-2 text-xl font-semibold">Enterprise Monitor</h1>
          <p class="mt-1 text-sm text-slate-400">{{ contextLabel() }}</p>
          <nav class="mt-8 space-y-2">
            @for (item of visibleMenu(); track item.route) {
              <a
                [routerLink]="item.route"
                routerLinkActive="border-cyan-400/30 bg-cyan-500/15 text-cyan-200"
                class="block rounded-xl border border-transparent px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800/80 hover:text-white"
              >
                {{ item.label }}
              </a>
            }
          </nav>
        </aside>
        <main class="flex-1">
          <header class="border-b border-slate-800/80 bg-slate-900/35 p-4 backdrop-blur">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-sm text-slate-400">Usuário logado</p>
                <p class="text-lg font-semibold">{{ currentUserName() }}</p>
                <p class="text-xs text-slate-400">{{ currentUserRole() }}</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-300">
                  Organização: {{ currentOrgName() }}
                </div>
                <button (click)="authStore.logout()" class="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm text-slate-200 hover:bg-slate-700">Sair</button>
              </div>
            </div>
          </header>
          <section class="p-6"><router-outlet /></section>
        </main>
      </div>
    </div>
  `
})
export class ShellLayoutComponent {
  readonly authStore = inject(AuthStoreService);
  private readonly tenant = inject(TenantContextService);

  readonly currentUserName = computed(() => this.authStore.currentUser()?.name ?? '-');
  readonly currentUserRole = computed(() => this.authStore.currentUser()?.role ?? '-');
  readonly currentOrgName = computed(() => {
    if (this.authStore.role() === Role.SUPER_ADMIN) return 'Contexto Global';
    return this.tenant.tenantOrganization()?.name ?? '-';
  });
  readonly contextLabel = computed(() =>
    this.authStore.role() === Role.SUPER_ADMIN ? 'Visão global multi-tenant' : 'Visão isolada por tenant'
  );
  readonly visibleMenu = computed(() => {
    const role = this.authStore.role();
    if (!role) return [];
    const source = role === Role.SUPER_ADMIN ? SUPER_ADMIN_MENU : ORG_MENU;
    return source.filter((item) => item.roles.includes(role));
  });
}
