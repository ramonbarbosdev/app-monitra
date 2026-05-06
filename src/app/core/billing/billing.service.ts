import { Injectable } from '@angular/core';
import { MockApiService } from '../services/mock-api.service';
import { BillingMapper } from './billing.mapper';
import { CheckoutRequestDto, SubscriptionDto } from './billing.dto';

@Injectable({ providedIn: 'root' })
export class BillingService {
  constructor(private readonly mockApi: MockApiService) {}

  async createSubscription(payload: CheckoutRequestDto): Promise<SubscriptionDto> {
    if (!payload.acceptedTerms) {
      throw new Error('Você deve aceitar os termos para concluir a assinatura.');
    }

    const sanitized = BillingMapper.sanitizeCheckout(payload);
    // Checkout mockado: nunca processar cartão real nesta camada.
    const { organizationId, adminUserId } = await this.mockApi.createOrganizationWithAdmin({
      organizationName: sanitized.companyName,
      adminName: sanitized.ownerName,
      adminEmail: sanitized.ownerEmail
    });

    await new Promise((resolve) => setTimeout(resolve, 900));
    return {
      id: `sub-${Date.now()}`,
      planId: sanitized.planId,
      organizationId,
      adminUserId,
      status: 'ACTIVE',
      createdAt: new Date().toISOString()
    };
  }
}
