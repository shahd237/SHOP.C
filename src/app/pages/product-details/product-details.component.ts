import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { StarRatingComponent } from '../../shared/components/star-rating/star-rating.component';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, ProductCardComponent, StarRatingComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  product?: Product;
  related: Product[] = [];
  activeImage = '';
  selectedColor = '';
  selectedSize = '';
  quantity = 1;
  activeTab: 'description' | 'specs' | 'reviews' = 'description';
  added = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    public cart: CartService,
    public wishlist: WishlistService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.product = this.productService.getBySlug(params['slug']);
      if (this.product) {
        this.activeImage = this.product.images[0];
        this.selectedColor = this.product.colors?.[0] || '';
        this.selectedSize = this.product.sizes?.[0] || '';
        this.related = this.productService.getRelated(this.product);
        this.quantity = 1;
        this.activeTab = 'description';
        this.added = false;
      }
    });
  }

  incrementQty(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decrementQty(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  onAddToCart(): void {
    if (!this.product) return;
    this.cart.add(this.product, this.quantity, this.selectedColor, this.selectedSize);
    this.added = true;
    setTimeout(() => (this.added = false), 2500);
  }
}
