import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthStoreService } from '../../core/services/auth-store.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="flex min-h-screen items-center justify-center px-6">
      <div class="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur">
        <p class="text-xs uppercase tracking-[0.25em] text-cyan-300">Monitra</p>
        <h1 class="mt-2 text-2xl font-semibold">Login</h1>
        <p class="mt-1 text-sm text-slate-400">Acesse sua organização com segurança.</p>

        <form class="mt-5 space-y-3" (ngSubmit)="submit()">
          <input [(ngModel)]="email" name="email" type="email" required placeholder="Email" class="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" />
          <input [(ngModel)]="password" name="password" type="password" required placeholder="Senha" class="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" />
          @if (error()) { <p class="text-sm text-rose-300">{{ error() }}</p> }
          <button [disabled]="loading()" class="w-full rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-900 disabled:opacity-60">
            {{ loading() ? 'Entrando...' : 'Entrar' }}
          </button>
        </form>

        <div class="mt-5 text-xs text-slate-400">
          <p>Usuários mock:</p>
          <p>root@watchtower.com / 123456</p>
          <p>admin@acme.com / 123456</p>
          <p>multiadmin@watchtower.com / 123456</p>
          <p>user@acme.com / 123456</p>
        </div>
      </div>
    </div>
  `
})
export class AuthLoginPage {
  private readonly authStore = inject(AuthStoreService);
  readonly loading = signal(false);
  readonly error = signal('');
  email = 'root@watchtower.com';
  password = '123456';

  async submit(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      await this.authStore.login({ email: this.email, password: this.password });
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : 'Falha de autenticação.');
    } finally {
      this.loading.set(false);
    }
  }
}
