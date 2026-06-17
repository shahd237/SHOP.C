# ShopHub

A full e-commerce front-end built with Angular 18 (standalone components, signals) using static, in-memory product data — no backend or API required.

## What's included

13 pages, matching the original Figma flow:

- Home (hero, categories, featured products, deals, new arrivals)
- Sign up / Log in (static demo auth, persisted to localStorage)
- Category listing (filters: price, rating; sort: price, rating, newest)
- Product details (image gallery, color/size selection, quantity, tabs, related products)
- Wishlist
- Cart (quantity controls, order summary, free shipping threshold)
- Checkout (shipping form, payment method, order confirmation)
- Account (profile, order history, addresses, wishlist tabs)
- About
- Contact (working static form with confirmation state)
- 404

## Stack

- Angular 18, standalone components (no NgModules)
- Angular Router with lazy-loaded routes
- Signals for cart / wishlist / auth state
- SCSS with a shared design-token system (`src/styles.scss`)
- Static data in `src/app/data/` (products + categories) — swap `ProductService` for an HTTP-backed version later without touching components

## Running it

```bash
npm install
npm start
```

Then open http://localhost:4200.

## Project structure

```
src/app/
├── core/
│   ├── models/         # Product, Cart, User, Order interfaces
│   └── services/       # product, cart, wishlist, auth services (signal-based)
├── shared/components/  # header, footer, product-card, star-rating
├── pages/               # one folder per route
└── data/                # static product & category catalogs
```

## Notes on the data layer

`ProductService`, `CartService`, `WishlistService`, and `AuthService` are the only places that touch data. Cart and wishlist state persist to `localStorage` so it survives a refresh. `AuthService.login()` accepts any email/password and loads a demo profile — there's no real authentication, since this is a static-data build.

To eventually connect a real backend: replace the contents of these four services with HTTP calls. Every component depends on the service's public methods, not on the static arrays directly, so the swap shouldn't touch templates.
