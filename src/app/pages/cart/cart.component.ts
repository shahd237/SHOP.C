import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  constructor(public cart: CartService) {}

  updateQty(productId: string, quantity: number): void {
    this.cart.updateQuantity(productId, quantity);
  }

  shipping(): number {
    return this.cart.subtotal() >= 75 || this.cart.subtotal() === 0 ? 0 : 8.99;
  }

  tax(): number {
    return this.cart.subtotal() * 0.08;
  }

  total(): number {
    return this.cart.subtotal() + this.shipping() + this.tax();
  }
}
