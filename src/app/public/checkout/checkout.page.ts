import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BillingService } from '../../core/billing/billing.service';
import { BillingStoreService } from '../../core/billing/billing-store.service';
import { CheckoutRequestDto } from '../../core/billing/billing.dto';
import { BillingMapper } from '../../core/billing/billing.mapper';
import { PlansService } from '../../core/plans/plans.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="mx-auto max-w-3xl px-6 py-10">
      <h1 class="text-3xl font-bold">Checkout seguro (mock)</h1>
      <p class="mt-2 text-slate-400">Fluxo simulado para validar jornada comercial. Nenhum cartão real é processado.</p>
      <div class="mt-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <p class="font-semibold">{{ plan()?.name }} - R$ {{ plan()?.priceMonthly }}/mês</p>
      </div>

      <form class="mt-6 space-y-4" (ngSubmit)="submit()">
        <div class="grid gap-3 md:grid-cols-2">
          <input [(ngModel)]="companyName" name="companyName" required placeholder="Nome da organização" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="cnpj" name="cnpj" required placeholder="CNPJ" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="ownerName" name="ownerName" required placeholder="Nome do responsável" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="ownerEmail" name="ownerEmail" required placeholder="Email" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="phone" name="phone" required placeholder="Telefone" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
        </div>

        <div class="grid gap-3 md:grid-cols-2">
          <input [(ngModel)]="cardNumber" name="cardNumber" required placeholder="Número do cartão" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="cardName" name="cardName" required placeholder="Nome no cartão" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="expiry" name="expiry" required placeholder="Validade" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="cvv" name="cvv" required placeholder="CVV" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
        </div>

        <div class="grid gap-3 md:grid-cols-3">
          <input [(ngModel)]="zipCode" name="zipCode" required placeholder="CEP" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="city" name="city" required placeholder="Cidade" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
          <input [(ngModel)]="state" name="state" required placeholder="Estado" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" />
        </div>

        <label class="flex items-center gap-2 text-sm"><input type="checkbox" [(ngModel)]="acceptedTerms" name="acceptedTerms" /> Aceito os termos de uso</label>
        @if (error()) { <p class="text-sm text-rose-300">{{ error() }}</p> }
        <button [disabled]="loading()" class="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-900 disabled:opacity-60">
          {{ loading() ? 'Processando...' : 'Assinar agora' }}
        </button>
      </form>
    </div>
  `
})
export class CheckoutPage {
  private readonly route = inject(ActivatedRoute);
  private readonly plans = inject(PlansService);
  private readonly billing = inject(BillingService);
  private readonly billingStore = inject(BillingStoreService);
  private readonly router = inject(Router);

  readonly plan = computed(() => this.plans.getById(this.route.snapshot.paramMap.get('planId') ?? ''));
  readonly loading = signal(false);
  readonly error = signal('');

  companyName = '';
  cnpj = '';
  ownerName = '';
  ownerEmail = '';
  phone = '';
  cardNumber = '';
  cardName = '';
  expiry = '';
  cvv = '';
  zipCode = '';
  city = '';
  state = '';
  acceptedTerms = false;

  async submit(): Promise<void> {
    const chosenPlan = this.plan();
    if (!chosenPlan) {
      this.error.set('Plano inválido.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    try {
      const payload: CheckoutRequestDto = {
        planId: chosenPlan.id,
        companyName: this.companyName,
        cnpj: this.cnpj,
        ownerName: this.ownerName,
        ownerEmail: this.ownerEmail,
        phone: this.phone,
        billingZipCode: this.zipCode,
        billingCity: this.city,
        billingState: this.state,
        paymentMethod: BillingMapper.maskCard(this.cardNumber, this.cardName, this.expiry, this.cvv),
        acceptedTerms: this.acceptedTerms
      };
      const subscription = await this.billing.createSubscription(payload);
      this.billingStore.setLatestSubscription(subscription);
      this.router.navigateByUrl('/checkout-success');
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : 'Falha no checkout mockado.');
    } finally {
      this.loading.set(false);
    }
  }
}
