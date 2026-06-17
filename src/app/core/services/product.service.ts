import { Injectable, signal } from '@angular/core';
import { Product, Category } from '../models/product.model';
import { PRODUCTS } from '../../data/products.data';
import { CATEGORIES } from '../../data/categories.data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly _products = signal<Product[]>(PRODUCTS);
  private readonly _categories = signal<Category[]>(CATEGORIES);

  readonly products = this._products.asReadonly();
  readonly categories = this._categories.asReadonly();

  getAll(): Product[] {
    return this._products();
  }

  getCategories(): Category[] {
    return this._categories();
  }

  getById(id: string): Product | undefined {
    return this._products().find((p) => p.id === id);
  }

  getBySlug(slug: string): Product | undefined {
    return this._products().find((p) => p.slug === slug);
  }

  getByCategory(categorySlug: string): Product[] {
    return this._products().filter((p) => p.category === categorySlug);
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return this._categories().find((c) => c.slug === slug);
  }

  getFeatured(): Product[] {
    return this._products().filter((p) => p.isFeatured);
  }

  getNewArrivals(): Product[] {
    return this._products().filter((p) => p.isNew);
  }

  getDeals(): Product[] {
    return this._products().filter((p) => !!p.discountPercent);
  }

  getRelated(product: Product, count = 4): Product[] {
    return this._products()
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, count);
  }

  search(query: string): Product[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return this._products().filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }
}
