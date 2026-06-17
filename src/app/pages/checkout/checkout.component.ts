import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { Address } from '../../core/models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  orderPlaced = false;
  orderId = '';
  paymentMethod: 'card' | 'paypal' | 'cod' = 'card';

  address: Address = {
    fullName: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    phone: ''
  };

  card = { number: '', expiry: '', cvc: '' };

  constructor(
    public cart: CartService,
    private auth: AuthService
  ) {
    const savedAddress = this.auth.user()?.addresses?.[0];
    if (savedAddress) {
      this.address = { ...savedAddress };
    }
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

  placeOrder(event: Event): void {
    event.preventDefault();
    if (!this.cart.items().length) return;
    this.orderId = Math.random().toString(36).slice(2, 9).toUpperCase();
    this.orderPlaced = true;
    this.cart.clear();
  }
}
