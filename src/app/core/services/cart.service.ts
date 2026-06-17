import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';
import { storage } from './storage.util';

const STORAGE_KEY = 'shophub_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(storage.get<CartItem[]>(STORAGE_KEY, []));

  readonly items = this._items.asReadonly();

  readonly count = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this._items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  add(product: Product, quantity = 1, color?: string, size?: string): void {
    const items = [...this._items()];
    const existing = items.findIndex(
      (i) => i.product.id === product.id && i.selectedColor === color && i.selectedSize === size
    );

    if (existing > -1) {
      items[existing] = { ...items[existing], quantity: items[existing].quantity + quantity };
    } else {
      items.push({ product, quantity, selectedColor: color, selectedSize: size });
    }

    this.persist(items);
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }
    const items = this._items().map((i) =>
      i.product.id === productId ? { ...i, quantity } : i
    );
    this.persist(items);
  }

  remove(productId: string): void {
    this.persist(this._items().filter((i) => i.product.id !== productId));
  }

  clear(): void {
    this.persist([]);
  }

  private persist(items: CartItem[]): void {
    this._items.set(items);
    storage.set(STORAGE_KEY, items);
  }
}
