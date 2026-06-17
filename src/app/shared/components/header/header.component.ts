import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  categories;
  mobileMenuOpen = false;
  searchQuery = '';

  constructor(
    public cart: CartService,
    public wishlist: WishlistService,
    private productService: ProductService,
    private router: Router
  ) {
    this.categories = this.productService.getCategories();
  }

  onSearch(): void {
    const q = this.searchQuery.trim();
    if (!q) return;
    this.mobileMenuOpen = false;
    this.router.navigate(['/'], { queryParams: { q } });
  }
}
