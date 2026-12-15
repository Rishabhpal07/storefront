# Storefront — E-commerce Frontend

A responsive e-commerce storefront built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** for the WhatBytes Frontend Developer Intern assignment.

**Live demo:** <add Vercel URL after deployment>

**Author:** Rishabh Pal — [github.com/Rishabhpal07](https://github.com/Rishabhpal07)

## Features

- **Product listing page (`/`)** — responsive grid (3 columns on desktop, 2 on tablet, 1 on mobile) with product image, title, price, star rating, and a quick Add to Cart button.
- **Filters sidebar** — category radio filter (All / Electronics / Clothing / Home) and a price range slider (0–1000).
- **Search** — header search input filters products by title/brand using string matching.
- **URL-based filters** — filter and search state lives in the URL (e.g. `/?category=electronics&price=0-500&q=phone`), so filtered views are shareable and survive refresh/back navigation.
- **Product detail page (`/product/[id]`)** — image carousel with thumbnails, title, price, star rating, description, category, brand, quantity selector, Add to Cart, and a reviews section.
- **Cart page (`/cart`)** — list of added products with quantity controls, remove-item option, clear cart, and a price summary (subtotal, shipping, total). Free shipping over $100.
- **Cart state management** — React Context (`CartContext`) shared across the app; the header shows a live cart badge, and the cart persists in `localStorage`.
- **Empty states** — friendly "No products found" and "Your cart is empty" screens with recovery actions.
- **Add-to-cart feedback** — buttons briefly switch to an "Added" state on click.

## Tech Stack

- Next.js 15 (App Router) + React 19
- TypeScript
- Tailwind CSS
- lucide-react icons
- Product images served from the DummyJSON CDN

## Project Structure

```
src/
  app/
    page.tsx              # Product listing + filter logic (URL search params)
    product/[id]/page.tsx # Product detail page (dynamic route, SSG)
    cart/page.tsx         # Cart page
    layout.tsx            # Shared header/footer + cart provider
  components/
    Header.tsx            # Logo, search, cart button with badge, avatar
    Footer.tsx            # Filter links, About Us, social icons, copyright
    Filters.tsx           # Category + price filter sidebar (writes URL params)
    ProductCard.tsx       # Single product card
    ProductGallery.tsx    # Detail-page image carousel
    QuantityAddToCart.tsx # Quantity selector + add button
    AddToCartButton.tsx   # Button with "Added" feedback
    Stars.tsx             # Star rating display
  context/
    CartContext.tsx       # Cart state + localStorage persistence
  data/
    products.ts           # Product catalogue (24 products) and types
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deployment

Deployed on Vercel. After deploying, add the live URL at the top of this README.

## Screenshots

<!-- Add screenshots of the listing, detail and cart pages here. -->
