import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <h2 class="text-2xl font-semibold">Configurações do Sistema</h2>
    <div class="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
      <p>Modo de manutenção global: <span class="text-emerald-300">Desativado</span></p>
      <p class="mt-2">Retenção padrão de incidentes: 90 dias</p>
      <p class="mt-2">Janela padrão de monitoramento: 30 segundos</p>
    </div>
  `
})
export class SystemSettingsPage {}
