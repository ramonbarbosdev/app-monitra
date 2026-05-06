import { Injectable } from '@angular/core';
import { PlanDto } from './plan.dto';

const PLANS: PlanDto[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: 49,
    description: 'Ideal para equipes pequenas iniciando monitoramento.',
    features: [
      'Até 5 APIs monitoradas',
      'Verificação a cada 5 minutos',
      'Alertas por email',
      'Histórico de 7 dias'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    priceMonthly: 149,
    description: 'Escala operacional para produtos em crescimento.',
    features: [
      'Até 30 APIs monitoradas',
      'Verificação a cada 1 minuto',
      'Alertas por email, Slack e Discord',
      'Histórico de 30 dias',
      'Múltiplos usuários'
    ]
  },
  {
    id: 'business',
    name: 'Business',
    priceMonthly: 399,
    description: 'Governança avançada e performance enterprise.',
    features: [
      'APIs ilimitadas',
      'Verificação a cada 30 segundos',
      'Webhooks personalizados',
      'Histórico de 180 dias',
      'SLA avançado',
      'Suporte prioritário'
    ]
  }
];

@Injectable({ providedIn: 'root' })
export class PlansService {
  listPlans(): PlanDto[] {
    return PLANS;
  }

  getById(planId: string): PlanDto | undefined {
    return PLANS.find((plan) => plan.id === planId);
  }
}
