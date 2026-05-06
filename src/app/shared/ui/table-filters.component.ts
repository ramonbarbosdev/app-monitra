import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-table-filters',
  standalone: true,
  template: `
    <div class="mb-4 flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-900 p-3">
      <select class="rounded border border-slate-700 bg-slate-950 px-2 py-1 text-sm" [value]="status()" (change)="emitStatus($event)">
        @for (item of statusOptions(); track item.value) {
          <option [value]="item.value">{{ item.label }}</option>
        }
      </select>
      <select class="rounded border border-slate-700 bg-slate-950 px-2 py-1 text-sm" [value]="timeRange()" (change)="emitTimeRange($event)">
        @for (item of periodOptions(); track item.value) {
          <option [value]="item.value">{{ item.label }}</option>
        }
      </select>
    </div>
  `
})
export class TableFiltersComponent {
  readonly status = input.required<string>();
  readonly timeRange = input.required<string>();
  readonly statusOptions = input.required<Array<{ label: string; value: string }>>();
  readonly periodOptions = input.required<Array<{ label: string; value: string }>>();
  readonly statusChange = output<string>();
  readonly timeRangeChange = output<string>();

  emitStatus(event: Event): void {
    this.statusChange.emit((event.target as HTMLSelectElement).value);
  }

  emitTimeRange(event: Event): void {
    this.timeRangeChange.emit((event.target as HTMLSelectElement).value);
  }
}
