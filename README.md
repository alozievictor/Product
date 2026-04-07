# Product Explorer

A production-quality content explorer application built with Next.js, TypeScript, and Tailwind CSS. It fetches and displays product data from the DummyJSON API in a browsable, searchable interface.

## Live Demo

https://product-nine-opal.vercel.app/

## Setup Instructions

git clone https://github.com/your-username/product-explorer
cd product-explorer
npm install
npm run dev


Open [http://localhost:3000](http://localhost:3000) in your browser.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Data Fetching:** Native fetch (server) + TanStack Query (client)
- **API:** DummyJSON Products API
- **Deployment:** Vercel

## Architecture Decisions

### API Choice - DummyJSON Products

DummyJSON was chosen because it provides pagination, search, category filtering, and rich product data (images, ratings, reviews, metadata) out of the box with no API key required. This allowed me to focus on architecture and performance rather than API setup and authentication.

### Hybrid Data Fetching Strategy

The app uses a hybrid approach that separates server and client responsibilities:

- **Server Components + native fetch** handle the initial page render. Data arrives with the HTML on first load. Next.js `revalidate: 60` serves cached responses for 60 seconds and then refreshes in the background.
- **TanStack Query** handles interactive state on the client, including search, filtering, and pagination.
- **`initialData` pattern** passes server-fetched data into TanStack Query for the default view (no search, no filter, page 1), preventing double-fetching on initial render.

### URL-Driven State

Search, category filter, and page number live in URL query parameters (`?search=phone&category=smartphones&page=2`). This provides:

- Shareable URLs
- Reliable browser back/forward behavior
- Refresh-safe state persistence
- A single source of truth via `useSearchParams()`

### Folder Structure

- `app/` - Routes, pages, route-level loading UI, and error boundaries
- `components/features/` - Product-specific UI pieces (cards, filters, pagination, detail views)
- `components/ui/` - Reusable UI primitives
- `hooks/` - Shared hooks (for example, debouncing)
- `lib/` - Centralized data-fetching API layer
- `provider/` - App-level providers (TanStack Query)
- `types/` - TypeScript domain models

### Pagination over Infinite Scroll

Pagination was chosen for three reasons:

1. **SEO** - each page has a distinct URL
2. **Accessibility** - keyboard and screen-reader navigation are predictable
3. **Simplicity** - it maps directly to DummyJSON's native `limit/skip` API pattern

## Performance Optimizations

### 1. `next/image` with explicit sizing

Product images use `next/image` with `fill` and `sizes`, allowing the browser to request appropriately sized images by viewport. The detail-page hero image uses `priority` to improve LCP.

### 2. Next.js fetch caching

Two cache strategies are used intentionally:

- `revalidate: 60` on product fetches for freshness/performance balance
- `force-cache` on category fetches because categories are relatively stable

### 3. `next/font/google`

Inter is loaded with `next/font/google`, reducing external font request overhead and improving rendering stability.

### 4. TanStack Query client-side caching

`staleTime: 60 * 1000` keeps recent queries fresh for 60 seconds. `placeholderData` preserves previous results during pagination and avoids visual jumps.

### 5. Server Components by default

Non-interactive UI stays server-rendered to minimize client JavaScript. Only interactive components are marked with `'use client'`.

## Trade-offs and Known Limitations

### Search + Category filter behavior

DummyJSON does not support combining search and category in one endpoint. This project currently prioritizes one API path at a time in `getProducts` (`search` first, then `category`, then default listing), so combined filtering is not fully supported server-side.

### Review count on listing cards

Listing cards derive review count from `reviews.length`. This is accurate for returned data, though a production API would typically provide a dedicated aggregated `reviewCount` field.


The application was deployed on Vercel for faster iteration and seamless integration with Next.js App Router. While Cloudflare Workers was considered to align with the preferred hosting environment, Vercel was chosen to prioritize development speed and stability within the given time constraints.


## What I Would Do Next With More Time

1. Add Cloudflare Workers deployment with OpenNext and expose cache observability headers (`x-cache-status`) for listing routes.
2. Add streaming boundaries for detail sub-sections (for example, reviews) to improve perceived performance on slower networks.
3. Add automated tests and scripts for critical flows (search, filters, pagination, and error states).
