import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { StarRatingComponent } from '../star-rating/star-rating.component';
import { WishlistService } from '../../../core/services/wishlist.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, StarRatingComponent],
  template: `
    <article class="card">
      <a class="thumb" [routerLink]="['/product', product.slug]">
        <img [src]="product.images[0]" [alt]="product.name" loading="lazy" />
        @if (product.discountPercent) {
          <span class="tag tag-accent">-{{ product.discountPercent }}%</span>
        } @else if (product.isNew) {
          <span class="tag tag-dark">New</span>
        }
        <button
          class="wish-btn"
          [class.active]="wishlist.isWishlisted(product.id)"
          (click)="onToggleWishlist($event)"
          [attr.aria-label]="wishlist.isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
        >
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 5 5.4 5c2 0 3.3 1 4.6 2.7C11.3 6 12.6 5 14.6 5 18 5 19.6 8.4 22 11.7 19.5 16.4 12 21 12 21z"/>
          </svg>
        </button>
      </a>
      <div class="body">
        <p class="cat text-muted">{{ product.category }}</p>
        <a [routerLink]="['/product', product.slug]" class="name">{{ product.name }}</a>
        <app-star-rating [rating]="product.rating" [reviewCount]="product.reviewCount" />
        <div class="price-row">
          <span class="price">\${{ product.price.toFixed(2) }}</span>
          @if (product.oldPrice) {
            <span class="old-price">\${{ product.oldPrice.toFixed(2) }}</span>
          }
        </div>
      </div>
      <button class="add-btn btn btn-dark btn-block btn-sm" (click)="onAddToCart($event)">
        Add to cart
      </button>
    </article>
  `,
  styles: [`
    .card {
      display: flex;
      flex-direction: column;
      background: var(--white);
      border: 1px solid var(--line);
      border-radius: var(--radius-md);
      overflow: hidden;
      transition: box-shadow 0.2s ease, transform 0.2s ease;
      height: 100%;
    }
    .card:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-2px);
    }
    .thumb {
      position: relative;
      display: block;
      aspect-ratio: 1 / 1;
      background: var(--paper-dim);
      overflow: hidden;
    }
    .thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .card:hover .thumb img {
      transform: scale(1.05);
    }
    .tag {
      position: absolute;
      top: 10px;
      left: 10px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.03em;
      padding: 4px 9px;
      border-radius: 999px;
      text-transform: uppercase;
    }
    .tag-accent { background: var(--accent); color: var(--white); }
    .tag-dark { background: var(--ink); color: var(--white); }
    .wish-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: rgba(255,255,255,0.92);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.15s ease;
    }
    .wish-btn svg {
      fill: none;
      stroke: var(--ink);
      stroke-width: 1.8;
    }
    .wish-btn.active svg {
      fill: var(--accent);
      stroke: var(--accent);
    }
    .wish-btn:hover {
      transform: scale(1.1);
    }
    .body {
      padding: 14px 14px 4px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      flex: 1;
    }
    .cat {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .name {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 14.5px;
      line-height: 1.35;
      color: var(--ink);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      min-height: 38px;
    }
    .name:hover {
      color: var(--accent);
    }
    .price-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-top: 2px;
    }
    .price {
      font-weight: 700;
      font-size: 16px;
    }
    .old-price {
      font-size: 13px;
      color: var(--muted);
      text-decoration: line-through;
    }
    .add-btn {
      margin: 12px 14px 14px;
      border-radius: var(--radius-sm);
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addedToCart = new EventEmitter<Product>();

  constructor(
    public wishlist: WishlistService,
    private cart: CartService
  ) {}

  onToggleWishlist(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.wishlist.toggle(this.product);
  }

  onAddToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cart.add(this.product, 1);
    this.addedToCart.emit(this.product);
  }
}
