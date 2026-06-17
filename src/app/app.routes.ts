import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'ShopHub — Considered everyday goods'
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login.component').then((m) => m.LoginComponent),
    title: 'Sign in — ShopHub'
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/auth/signup/signup.component').then((m) => m.SignupComponent),
    title: 'Create account — ShopHub'
  },
  {
    path: 'category/:slug',
    loadComponent: () => import('./pages/category/category.component').then((m) => m.CategoryComponent),
    title: 'Shop — ShopHub'
  },
  {
    path: 'product/:slug',
    loadComponent: () =>
      import('./pages/product-details/product-details.component').then((m) => m.ProductDetailsComponent),
    title: 'Product — ShopHub'
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./pages/wishlist/wishlist.component').then((m) => m.WishlistComponent),
    title: 'Wishlist — ShopHub'
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.component').then((m) => m.CartComponent),
    title: 'Your cart — ShopHub'
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout.component').then((m) => m.CheckoutComponent),
    title: 'Checkout — ShopHub'
  },
  {
    path: 'account',
    loadComponent: () => import('./pages/account/account.component').then((m) => m.AccountComponent),
    title: 'Your account — ShopHub'
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About — ShopHub'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact — ShopHub'
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: '404 — ShopHub'
  }
];
