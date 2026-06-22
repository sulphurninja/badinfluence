# BAD INFLUENCE

Premium Gen-Z streetwear e-commerce — _"Supreme meets Represent."_ A full-stack storefront with a hype-driven UI, dynamic product/collection management, and a complete admin panel.

## Stack

- **Next.js 15** (App Router, RSC) + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** + **Framer Motion**
- **MongoDB / Mongoose** (DB-first with static fallback)
- **JWT** authentication (user + admin roles)
- **AWS S3** for product image storage
- **Zustand** for cart state
- **Razorpay** for payments

## Features

- Product-first homepage with animated hero carousel, trust bar, press strip, coupon ticket, UGC wall, review wall, editorial lookbook, and a filterable product grid
- Detailed product pages: multi-image galleries, accordions, dynamic reviews, pincode checker, mobile sticky add-to-cart
- Collections with live stats and cover art
- Full admin panel (`/admin`) with generic CRUD for products, collections, banners, etc., plus S3 image uploads
- Fully mobile-responsive with a portal-based mobile menu

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
# then fill in MONGODB_URI, JWT_SECRET, AWS_* and admin creds

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Seed the database

With the dev server running, hit the seed route (key from `SEED_KEY`):

```
/api/seed?key=YOUR_SEED_KEY
```

This populates products/collections and creates the admin user (`ADMIN_EMAIL` / `ADMIN_PASSWORD`). Log in at `/admin`.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Production build         |
| `npm run start` | Start the production app |
| `npm run lint`  | Run ESLint               |

## Environment variables

See [`.env.example`](./.env.example) for the full list. **Never commit `.env.local`** — it is gitignored.
