import { Injectable, signal } from '@angular/core';
import { User } from '../models/cart.model';
import { storage } from './storage.util';

const STORAGE_KEY = 'shophub_user';

const DEMO_USER: User = {
  id: 'u-001',
  firstName: 'Sam',
  lastName: 'Carter',
  email: 'sam.carter@example.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
  addresses: [
    {
      fullName: 'Sam Carter',
      street: '128 Harbor Street',
      city: 'Austin',
      state: 'TX',
      zip: '73301',
      country: 'United States',
      phone: '+1 (512) 555-0182'
    }
  ]
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>(storage.get<User | null>(STORAGE_KEY, null));

  readonly user = this._user.asReadonly();

  get isLoggedIn(): boolean {
    return this._user() !== null;
  }

  /** Static demo login — any credentials succeed and load the demo profile. */
  login(email: string, _password: string): User {
    const user: User = { ...DEMO_USER, email: email || DEMO_USER.email };
    this._user.set(user);
    storage.set(STORAGE_KEY, user);
    return user;
  }

  signup(firstName: string, lastName: string, email: string, _password: string): User {
    const user: User = {
      id: 'u-' + Date.now(),
      firstName,
      lastName,
      email,
      addresses: []
    };
    this._user.set(user);
    storage.set(STORAGE_KEY, user);
    return user;
  }

  logout(): void {
    this._user.set(null);
    storage.set(STORAGE_KEY, null);
  }
}
