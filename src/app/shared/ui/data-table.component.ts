import { Component } from '@angular/core';

@Component({
  selector: 'app-data-table',
  standalone: true,
  template: `
    <div class="overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/40">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <ng-content />
        </table>
      </div>
    </div>
  `
})
export class DataTableComponent {}
