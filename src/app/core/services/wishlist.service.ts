import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { storage } from './storage.util';

const STORAGE_KEY = 'shophub_wishlist';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly _items = signal<Product[]>(storage.get<Product[]>(STORAGE_KEY, []));

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);

  isWishlisted(productId: string): boolean {
    return this._items().some((p) => p.id === productId);
  }

  toggle(product: Product): void {
    const items = this._items();
    const exists = items.some((p) => p.id === product.id);
    const next = exists ? items.filter((p) => p.id !== product.id) : [...items, product];
    this._items.set(next);
    storage.set(STORAGE_KEY, next);
  }

  remove(productId: string): void {
    const next = this._items().filter((p) => p.id !== productId);
    this._items.set(next);
    storage.set(STORAGE_KEY, next);
  }

  clear(): void {
    this._items.set([]);
    storage.set(STORAGE_KEY, []);
  }
}
