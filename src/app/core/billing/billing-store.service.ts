import { Injectable, signal } from '@angular/core';
import { SubscriptionDto } from './billing.dto';

@Injectable({ providedIn: 'root' })
export class BillingStoreService {
  private readonly subscriptionState = signal<SubscriptionDto | null>(null);
  readonly latestSubscription = this.subscriptionState.asReadonly();

  setLatestSubscription(subscription: SubscriptionDto): void {
    this.subscriptionState.set(subscription);
  }
}
