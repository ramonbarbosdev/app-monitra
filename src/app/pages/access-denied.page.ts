import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-access-denied-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="flex min-h-screen items-center justify-center bg-slate-950 p-6">
      <div class="max-w-lg rounded-2xl border border-rose-500/30 bg-slate-900 p-8 text-center">
        <h1 class="text-2xl font-semibold text-rose-300">Acesso negado</h1>
        <p class="mt-2 text-slate-300">Seu perfil não possui permissão para visualizar esta página.</p>
        <a
          routerLink="/login"
          class="mt-5 inline-block rounded-lg bg-slate-800 px-4 py-2 text-slate-100 hover:bg-slate-700"
        >
          Voltar ao login
        </a>
      </div>
    </div>
  `
})
export class AccessDeniedPage {}
