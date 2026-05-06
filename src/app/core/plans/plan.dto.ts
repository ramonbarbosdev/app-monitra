export interface PlanDto {
  id: 'starter' | 'professional' | 'business';
  name: string;
  priceMonthly: number;
  description: string;
  features: string[];
}
