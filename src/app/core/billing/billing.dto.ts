export interface PaymentMethodDto {
  cardNumberMasked: string;
  cardholderName: string;
  expiry: string;
  cvvMasked: string;
}

export interface CheckoutRequestDto {
  planId: string;
  companyName: string;
  cnpj: string;
  ownerName: string;
  ownerEmail: string;
  phone: string;
  billingZipCode: string;
  billingCity: string;
  billingState: string;
  paymentMethod: PaymentMethodDto;
  acceptedTerms: boolean;
}

export interface SubscriptionDto {
  id: string;
  planId: string;
  organizationId: string;
  adminUserId: string;
  status: 'ACTIVE';
  createdAt: string;
}
