import { Component, Input, computed, signal } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  template: `
    <span class="stars" [attr.aria-label]="ratingValue() + ' out of 5 stars'">
      @for (i of [0,1,2,3,4]; track i) {
        <svg viewBox="0 0 20 20" width="14" height="14" [class.filled]="i < fullStars()">
          <path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L1.4 7.7l6-.7L10 1.5z"/>
        </svg>
      }
    </span>
    @if (showCount) {
      <span class="count text-muted">({{ reviewCount }})</span>
    }
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .stars {
      display: inline-flex;
      gap: 2px;
    }
    svg {
      fill: var(--line);
    }
    svg.filled {
      fill: var(--accent);
    }
    .count {
      font-size: 12px;
    }
  `]
})
export class StarRatingComponent {
  private _rating = signal(0);

  @Input() set rating(value: number) {
    this._rating.set(value ?? 0);
  }

  @Input() reviewCount = 0;
  @Input() showCount = true;

  ratingValue = computed(() => this._rating());
  fullStars = computed(() => Math.round(this._rating()));
}
