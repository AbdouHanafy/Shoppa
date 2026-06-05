# Shoppa

Shoppa is a SaaS e-commerce platform for Tunisian merchants. The project is built with Next.js App Router and is structured to support a public marketing site, merchant authentication, onboarding, dashboard management, public shop pages, and API routes for payments, uploads, and commerce data.

## Tech Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Supabase Auth, SSR client, and PostgreSQL integration
- Konnect and Paymee payment wrappers
- Cloudinary image upload wrapper
- Brevo transactional email wrapper
- Lucide React icons

## Getting Started

Install dependencies:

```bash
npm install
```

Create local environment variables:

```bash
cp .env.example .env.local
```

Fill `.env.local` with your real Supabase, payment, Cloudinary, Brevo, and app values.

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run Next.js linting
```

## Project Structure

```text
public/
  images/logos/              # Shoppa logo assets
  icons/                     # Favicons and icon assets
  og-image.png               # Social preview image

src/
  app/                       # Next.js App Router routes
    (marketing)/             # Public marketing pages
    (auth)/                  # Login, register, forgot password
    onboarding/              # Store creation flow
    dashboard/               # Merchant dashboard
    shop/                    # Public shop rendering
    api/                     # API routes
    globals.css              # Global styles and Tailwind layers
    layout.tsx               # Root layout and metadata
    not-found.tsx            # 404 page

  components/
    ui/                      # Reusable UI primitives
    layout/                  # Navbar, footer, dashboard shell
    marketing/               # Landing page and marketing sections
    onboarding/              # Onboarding UI pieces
    dashboard/               # Dashboard UI pieces
    shop/                    # Public storefront UI pieces

  constants/                 # App config, colors, templates, marketing data
  hooks/                     # Client React hooks
  lib/                       # Utilities and external service wrappers
  types/                     # Global TypeScript types

middleware.ts                # Auth guards and subdomain shop routing
```

## Routes

Public marketing:

- `/`
- `/features`
- `/pricing`
- `/templates`
- `/blog`
- `/blog/[slug]`

Authentication:

- `/login`
- `/register`
- `/forgot-password`

Onboarding:

- `/onboarding/template`
- `/onboarding/customize`
- `/onboarding/domain`
- `/onboarding/launch`

Dashboard:

- `/dashboard`
- `/dashboard/products`
- `/dashboard/products/new`
- `/dashboard/products/[id]`
- `/dashboard/orders`
- `/dashboard/orders/[id]`
- `/dashboard/analytics`
- `/dashboard/appearance`
- `/dashboard/settings`
- `/dashboard/settings/payment`
- `/dashboard/settings/delivery`

Public shop:

- `/shop/[slug]`
- `/shop/[slug]/product/[id]`
- `/shop/[slug]/checkout`

API:

- `/api/auth/callback`
- `/api/shops`
- `/api/shops/[id]`
- `/api/products`
- `/api/products/[id]`
- `/api/orders`
- `/api/orders/[id]`
- `/api/payment/konnect`
- `/api/payment/paymee`
- `/api/upload`

## Environment Variables

See `.env.example` for the full list:

- Supabase URL and anon key
- Supabase service role key
- Konnect API settings
- Paymee API settings
- Cloudinary credentials
- Brevo API key
- App URL and shop domain

Do not commit `.env.local`.

## Supabase Schema

The initial MVP schema lives in:

```text
supabase/schema.sql
```

Run it from the Supabase SQL editor to create:

- `shops`
- `products`
- `orders`
- indexes
- `updated_at` triggers
- Row Level Security policies

## Current Status

- Landing page implemented with Shoppa branding.
- Professional App Router folder structure is in place.
- Route placeholders are scaffolded for marketing, auth, onboarding, dashboard, shop, and API areas.
- External integration wrappers are scaffolded.
- Middleware supports dashboard/onboarding protection and wildcard shop subdomain rewrites.

## Notes

The project currently includes placeholder pages and API stubs for the future MVP work. Real Supabase tables, authentication flows, dashboard CRUD, payment webhooks, uploads, and storefront templates still need to be connected.
