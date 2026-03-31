# Architecture Decisions

## 1. State Management and URL Persistence

**Decision:** Use nuqs v2 `useQueryStates` to store all dashboard filter state in URL query parameters.

**Rationale:** URL-persisted state enables shareable, bookmarkable dashboard views. Users can share a filtered view by copying the URL. The `parseAsStringLiteral` parser from nuqs enforces type safety on allowed enum values (e.g., region can only be "All" | "NA" | "EMEA" | "APAC" | "LATAM"), preventing invalid state from entering the URL.

`useQueryStates` is used in two places: `FilterBar` (for writing) and `DashboardShell` (for reading and triggering re-fetches). Both use the same parser definitions so they stay in sync.

The `shallow: false` option on `FilterBar` ensures that filter changes trigger Next.js navigation (updating `searchParams` on the server), which is important for SSR consistency on initial load.

## 2. Server vs. Client Component Split

**Decision:** The dashboard page (`/dashboard/page.tsx`) is an async server component that reads `searchParams`. `DashboardShell` is a client component that owns all interactive data fetching.

**Rationale:** Next.js 16 passes `searchParams` as a `Promise` that must be awaited in server components. Rendering the page server-side with initial params allows the server to produce meaningful HTML for the first paint. After hydration, `DashboardShell` takes over with `useQueryStates` to reactively re-fetch from `/api/dashboard` whenever filters change — without triggering a full server re-render.

All chart components (Recharts) must be client components because Recharts relies on `ResizeObserver` and SVG APIs that are unavailable in the Node.js server environment. Making them client components with `'use client'` is the correct approach rather than using dynamic imports with `ssr: false`.

## 3. Data Fetching Strategy

**Decision:** Client-side fetch from `DashboardShell` using `useEffect` + native `fetch`, rather than server-side streaming or SWR/React Query.

**Rationale:** The dashboard filters change frequently (every select interaction). Each change should fetch fresh data without a full-page navigation. Client-side fetching in `DashboardShell` is the simplest pattern that achieves this: the component watches filter state via `useQueryStates`, and the `useEffect`/`useCallback` pattern re-fetches whenever any filter changes.

The API route (`/api/dashboard`) includes an artificial 300ms delay to simulate real-world latency and demonstrate the loading states. In production, this would be replaced with actual database queries.

For the customer detail page, data is fetched server-side by calling the mock data function directly (rather than making an HTTP request to the API route), which avoids the need for an absolute base URL in server components.

## 4. Mock Data Design

**Decision:** All mock data is generated in `src/lib/mock-data.ts` as a module-level constant, with filter logic applied at call time via pure functions.

**Rationale:** Keeping mock data in a dedicated module makes it easy to replace with real database calls later. The `getDashboardData(filters)` function is the single point of truth for the API route, and `getCustomerDetail(id)` is called directly in the customer page server component. This avoids code duplication and keeps the API routes thin.

The mock data is deterministic (no `Math.random()` at module level) so that server rendering produces consistent HTML between requests, which is required by React 19's hydration reconciliation.

## 5. Styling and Theming

**Decision:** Use Tailwind CSS v4 with the `@import "tailwindcss"` directive and dark mode via `prefers-color-scheme` media query. No CSS-in-JS, no Tailwind configuration file.

**Rationale:** Tailwind v4 changes the configuration model — the `tailwind.config.js` file is optional and the `@theme` block in CSS replaces `theme.extend`. The project uses `@theme inline` in `globals.css` to map CSS custom properties to Tailwind design tokens.

Dark mode classes (`dark:bg-zinc-900`, etc.) are used throughout with a consistent color palette:
- Cards: `bg-white dark:bg-zinc-900` with `border-zinc-200 dark:border-zinc-800`
- Primary accent: `text-blue-600` / `bg-blue-600`
- Positive trends: `text-emerald-600`
- Negative trends: `text-red-600`
- Muted text: `text-zinc-500`

This ensures visual consistency across both light and dark themes without requiring JavaScript-based theme switching.
