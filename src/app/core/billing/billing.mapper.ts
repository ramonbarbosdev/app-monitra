import { CheckoutRequestDto, PaymentMethodDto } from './billing.dto';

export class BillingMapper {
  static maskCard(cardNumber: string, holder: string, expiry: string, cvv: string): PaymentMethodDto {
    const digits = cardNumber.replace(/\s+/g, '');
    const suffix = digits.slice(-4);
    return {
      cardNumberMasked: `**** **** **** ${suffix}`,
      cardholderName: holder,
      expiry,
      cvvMasked: cvv ? '***' : ''
    };
  }

  static sanitizeCheckout(input: CheckoutRequestDto): CheckoutRequestDto {
    return {
      ...input,
      cnpj: input.cnpj.replace(/[^\d]/g, ''),
      phone: input.phone.replace(/[^\d]/g, ''),
      billingZipCode: input.billingZipCode.replace(/[^\d]/g, '')
    };
  }
}
