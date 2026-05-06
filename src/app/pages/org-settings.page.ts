import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <h2 class="text-2xl font-semibold">Configurações da Organização</h2>
    <div class="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
      <p>Intervalo de monitoramento padrão: 30s</p>
      <p class="mt-2">SLA alvo: 99.9%</p>
      <p class="mt-2">Regra de escalonamento: incidente high em 5 minutos</p>
    </div>
  `
})
export class OrgSettingsPage {}
