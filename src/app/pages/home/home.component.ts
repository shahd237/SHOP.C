import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  featured: Product[] = [];
  newArrivals: Product[] = [];
  searchQuery = '';
  searchResults: Product[] = [];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.categories = this.productService.getCategories();
    this.featured = this.productService.getFeatured();
    this.newArrivals = this.productService.getNewArrivals();

    this.route.queryParams.subscribe((params) => {
      this.searchQuery = params['q'] || '';
      this.searchResults = this.searchQuery ? this.productService.search(this.searchQuery) : [];
    });
  }
}
