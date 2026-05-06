import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlansService } from '../../core/plans/plans.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen px-6 py-10">
      <div class="mx-auto max-w-6xl">
        <header class="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-900/40 px-5 py-3 backdrop-blur">
          <p class="text-sm font-semibold tracking-wide text-cyan-300">Monitra</p>
          <div class="flex items-center gap-2">
            <a routerLink="/pricing" class="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">Planos</a>
            <a routerLink="/login" class="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-100 hover:bg-slate-800">Login</a>
          </div>
        </header>

        <section class="mt-8 rounded-3xl border border-slate-800 bg-slate-900/45 p-10">
          <h1 class="text-4xl font-bold tracking-tight">Monitore APIs com contexto multi-tenant e confiabilidade enterprise</h1>
          <p class="mt-3 max-w-3xl text-slate-300">Alertas, incidentes, métricas e gestão por organização em uma plataforma SaaS pronta para escalar com seu negócio.</p>
          <div class="mt-6 flex gap-3">
            <a routerLink="/pricing" class="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-slate-900 hover:bg-cyan-400">Assinar agora</a>
            <a routerLink="/login" class="rounded-xl border border-slate-700 px-4 py-2 hover:bg-slate-800">Entrar</a>
          </div>
        </section>

        <section class="mt-8 grid gap-4 md:grid-cols-3">
          <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5"><h3 class="font-semibold">Proposta de valor</h3><p class="mt-2 text-sm text-slate-400">Centralize observabilidade operacional de APIs com SLA e governança.</p></div>
          <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5"><h3 class="font-semibold">Como funciona</h3><p class="mt-2 text-sm text-slate-400">Configure endpoints, receba alertas e trate incidentes por organização.</p></div>
          <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5"><h3 class="font-semibold">Benefícios</h3><p class="mt-2 text-sm text-slate-400">Menos downtime, respostas rápidas e visão executiva para times técnicos.</p></div>
        </section>

        <section class="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 class="text-2xl font-semibold">Planos</h2>
          <div class="mt-4 grid gap-4 md:grid-cols-3">
            @for (plan of plansService.listPlans(); track plan.id) {
              <div class="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <p class="font-semibold">{{ plan.name }}</p>
                <p class="mt-1 text-2xl font-bold">R$ {{ plan.priceMonthly }}/mês</p>
                <p class="mt-2 text-sm text-slate-400">{{ plan.description }}</p>
                <a [routerLink]="['/checkout', plan.id]" class="mt-4 inline-block rounded-lg bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-900">Assinar</a>
              </div>
            }
          </div>
        </section>
      </div>
    </div>
  `
})
export class PublicLandingPage {
  readonly plansService = inject(PlansService);
}
