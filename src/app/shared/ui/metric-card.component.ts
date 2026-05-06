import { Component, input } from '@angular/core';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  template: `
    <div class="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4 shadow-sm backdrop-blur">
      <p class="text-xs uppercase tracking-wide text-slate-400">{{ label() }}</p>
      <p class="mt-1 text-3xl font-semibold" [class]="valueClass()">{{ value() }}</p>
      @if (sparkline().length) {
        <svg class="mt-3 h-9 w-full" viewBox="0 0 100 20" preserveAspectRatio="none">
          <polyline fill="none" stroke="#22d3ee" stroke-width="1.5" [attr.points]="sparklinePoints()" />
        </svg>
      }
    </div>
  `
})
export class MetricCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly valueClass = input<string>('');
  readonly sparkline = input<number[]>([]);

  sparklinePoints(): string {
    const points = this.sparkline();
    if (!points.length) return '';
    const max = Math.max(...points);
    const min = Math.min(...points);
    const range = max - min || 1;
    return points
      .map((value, index) => {
        const x = (index / (points.length - 1 || 1)) * 100;
        const y = 20 - ((value - min) / range) * 18 - 1;
        return `${x},${y}`;
      })
      .join(' ');
  }
}
