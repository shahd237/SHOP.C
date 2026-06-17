import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';

interface PriceRange {
  label: string;
  min: number;
  max: number;
}

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ProductCardComponent],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent implements OnInit {
  slug = '';
  category?: Category;
  allCategories: Category[] = [];
  all: Product[] = [];
  filtered: Product[] = [];

  sortBy = 'featured';
  selectedPriceRange = 'All prices';
  minRating = 0;

  priceRanges: PriceRange[] = [
    { label: 'All prices', min: 0, max: Infinity },
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 – $150', min: 50, max: 150 },
    { label: '$150 – $300', min: 150, max: 300 },
    { label: 'Over $300', min: 300, max: Infinity }
  ];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.allCategories = this.productService.getCategories();
    this.route.params.subscribe((params) => {
      this.slug = params['slug'];
      this.category = this.productService.getCategoryBySlug(this.slug);
      this.all = this.productService.getByCategory(this.slug);
      this.clearFilters();
    });
  }

  selectPriceRange(range: PriceRange): void {
    this.selectedPriceRange = range.label;
    this.applyFilters();
  }

  selectRating(rating: number): void {
    this.minRating = rating;
    this.applyFilters();
  }

  hasActiveFilters(): boolean {
    return this.selectedPriceRange !== 'All prices' || this.minRating !== 0 || this.sortBy !== 'featured';
  }

  clearFilters(): void {
    this.selectedPriceRange = 'All prices';
    this.minRating = 0;
    this.sortBy = 'featured';
    this.applyFilters();
  }

  applySort(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    const range = this.priceRanges.find((r) => r.label === this.selectedPriceRange) || this.priceRanges[0];

    let result = this.all.filter(
      (p) => p.price >= range.min && p.price <= range.max && p.rating >= this.minRating
    );

    switch (this.sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        result = [...result].sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    this.filtered = result;
  }
}
