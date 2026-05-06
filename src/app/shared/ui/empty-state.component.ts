import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-8 text-center">
      <p class="text-lg font-medium text-slate-200">{{ title() }}</p>
      <p class="mt-1 text-sm text-slate-400">{{ description() }}</p>
    </div>
  `
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
