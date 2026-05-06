import { Component } from '@angular/core';

@Component({
  selector: 'app-skeleton-card',
  standalone: true,
  template: `
    <div class="animate-pulse rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      <div class="h-3 w-24 rounded bg-slate-700"></div>
      <div class="mt-4 h-7 w-20 rounded bg-slate-700"></div>
      <div class="mt-4 h-3 w-full rounded bg-slate-800"></div>
    </div>
  `
})
export class SkeletonCardComponent {}
