import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ProductService } from '../../core/services/product.service';
import { Order } from '../../core/models/cart.model';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss'
})
export class AccountComponent {
  tab: 'profile' | 'orders' | 'addresses' | 'wishlist' = 'profile';
  saved = false;
  fallbackAvatar =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44"><rect width="44" height="44" fill="%23e5e3dd"/></svg>';

  profileForm = { firstName: '', lastName: '', email: '' };
  orders: Order[] = [];

  constructor(
    public auth: AuthService,
    public wishlist: WishlistService,
    private productService: ProductService,
    private router: Router
  ) {
    const user = this.auth.user();
    if (user) {
      this.profileForm = { firstName: user.firstName, lastName: user.lastName, email: user.email };
    }
    this.orders = this.buildDemoOrders();
  }

  saveProfile(event: Event): void {
    event.preventDefault();
    this.saved = true;
    setTimeout(() => (this.saved = false), 2500);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }

  private buildDemoOrders(): Order[] {
    const all = this.productService.getAll();
    if (!all.length) return [];

    return [
      {
        id: 'SH48213',
        date: 'June 2, 2026',
        status: 'Delivered',
        items: [
          { product: all[0], quantity: 1 },
          { product: all[6], quantity: 1 }
        ],
        total: all[0].price + all[6].price
      },
      {
        id: 'SH47988',
        date: 'May 19, 2026',
        status: 'Shipped',
        items: [{ product: all[23], quantity: 1 }],
        total: all[23].price
      },
      {
        id: 'SH47650',
        date: 'April 30, 2026',
        status: 'Processing',
        items: [
          { product: all[13], quantity: 1 },
          { product: all[27], quantity: 2 }
        ],
        total: all[13].price + all[27].price * 2
      }
    ];
  }
}
