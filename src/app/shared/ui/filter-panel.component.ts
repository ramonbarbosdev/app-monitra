import { Component } from '@angular/core';

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  template: `
    <div class="mb-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur">
      <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <ng-content />
      </div>
    </div>
  `
})
export class FilterPanelComponent {}
