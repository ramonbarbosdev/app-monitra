import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlansService } from '../../core/plans/plans.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="mx-auto max-w-6xl px-6 py-10">
      <h1 class="text-3xl font-bold">Planos Monitra</h1>
      <p class="mt-2 text-slate-400">Escolha o plano ideal para seu estágio de crescimento.</p>
      <div class="mt-6 grid gap-4 md:grid-cols-3">
        @for (plan of plansService.listPlans(); track plan.id) {
          <div class="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <p class="text-lg font-semibold">{{ plan.name }}</p>
            <p class="mt-1 text-3xl font-bold">R$ {{ plan.priceMonthly }}/mês</p>
            <ul class="mt-4 space-y-1 text-sm text-slate-300">
              @for (feature of plan.features; track feature) {
                <li>• {{ feature }}</li>
              }
            </ul>
            <a [routerLink]="['/checkout', plan.id]" class="mt-5 inline-block rounded-lg bg-cyan-500 px-3 py-2 font-semibold text-slate-900">Ir para checkout</a>
          </div>
        }
      </div>
    </div>
  `
})
export class PricingPage {
  readonly plansService = inject(PlansService);
}
