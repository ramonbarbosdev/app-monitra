import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BillingStoreService } from '../../core/billing/billing-store.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="mx-auto max-w-2xl px-6 py-16 text-center">
      <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8">
        <h1 class="text-3xl font-bold text-emerald-200">Sua assinatura foi criada com sucesso.</h1>
        <p class="mt-3 text-slate-300">Organização criada: {{ organizationId() || '-' }}</p>
        <p class="mt-1 text-slate-400">Um usuário ADMIN foi provisionado para acesso inicial.</p>
        <a routerLink="/login" class="mt-6 inline-block rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-900">Acessar login</a>
      </div>
    </div>
  `
})
export class CheckoutSuccessPage {
  private readonly billingStore = inject(BillingStoreService);
  readonly organizationId = computed(() => this.billingStore.latestSubscription()?.organizationId ?? '');
}
