import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span class="inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium" [class]="classes()">{{ text() }}</span>`
})
export class StatusBadgeComponent {
  readonly text = input.required<string>();
  readonly tone = input<'success' | 'warning' | 'danger' | 'neutral'>('neutral');

  readonly classes = computed(() => {
    const tone = this.tone();
    if (tone === 'success') return 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300';
    if (tone === 'warning') return 'border-amber-500/30 bg-amber-500/15 text-amber-300';
    if (tone === 'danger') return 'border-rose-500/30 bg-rose-500/15 text-rose-300';
    return 'border-slate-700 bg-slate-800/80 text-slate-200';
  });
}
