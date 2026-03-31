# Product Analytics Dashboard

A full-featured product analytics dashboard built with Next.js 16, TypeScript, Recharts, and Tailwind CSS v4. Monitor Monthly Active Users, feature adoption, customer health scores, and platform breakdown — all with URL-persisted filters.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/dashboard`.

To run tests:

```bash
npx vitest run
```

To build for production:

```bash
npm run build
```

## Features

- **Dashboard Overview** (`/dashboard`) — KPI cards, usage trend chart, feature adoption chart, top customer table, platform breakdown donut chart
- **Customer Detail** (`/customers/[id]`) — Individual customer health score, usage trend, feature usage, recent activity log
- **URL-persisted filters** — Date range, region, segment, and feature filters are stored in URL query params via nuqs
- **Responsive design** — Mobile-first with Tailwind v4
- **Dark mode** — Follows system preference

## Architecture

```
src/
  app/
    page.tsx                  # Redirects to /dashboard
    layout.tsx                # Root layout with NuqsAdapter + Navbar
    dashboard/
      page.tsx                # Server component (async searchParams)
      loading.tsx             # Skeleton loading state
      error.tsx               # Error boundary
    customers/[id]/
      page.tsx                # Server component (async params)
      loading.tsx
      error.tsx
    api/
      dashboard/route.ts      # GET /api/dashboard?dateRange=&region=...
      customers/[id]/route.ts # GET /api/customers/:id
  components/
    nav/Navbar.tsx
    ui/Skeleton.tsx           # Reusable skeleton variants
    ui/EmptyState.tsx
    ui/ErrorState.tsx
    dashboard/
      DashboardShell.tsx      # Client component, fetches data, renders all sections
      FilterBar.tsx           # nuqs useQueryStates filters
      KPICard.tsx
      UsageTrendChart.tsx     # Recharts LineChart
      FeatureAdoptionChart.tsx # Recharts BarChart (horizontal)
      CustomerTable.tsx
      PlatformBreakdown.tsx   # Recharts PieChart (donut)
    customers/
      CustomerSummary.tsx
      CustomerUsageChart.tsx
      CustomerFeatures.tsx
      CustomerActivity.tsx
  lib/
    types.ts                  # Shared TypeScript types
    mock-data.ts              # Deterministic mock data + filter logic
  __tests__/
    KPICard.test.tsx
    FilterBar.test.tsx
    CustomerTable.test.tsx
    setup.ts
```

### Key architectural decisions

- **DashboardShell is a client component** that owns filter-reactive data fetching via `useEffect` + `fetch('/api/dashboard')`. This avoids full-page server re-renders on every filter change.
- **searchParams are passed server-side** to DashboardShell as `initialParams` for initial render alignment, but client state takes over immediately.
- **All chart components are client components** since Recharts uses browser APIs (`ResizeObserver`, SVG rendering).
- **nuqs v2** manages URL query state. `useQueryStates` reads/writes all filters atomically.
- **No `export const revalidate`** — the project uses `reactCompiler: true` and does not enable `cacheComponents`, so standard Next.js 16 dynamic rendering applies.

## Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.2.1 | Framework |
| react | 19.2.4 | UI |
| recharts | ^3 | Charts |
| nuqs | ^2.8.9 | URL state |
| tailwindcss | ^4 | Styling |
| vitest | ^4 | Testing |
| @testing-library/react | ^16 | Component tests |

## Assumptions

- All data is mocked. Filters apply deterministic subset logic on the mock dataset.
- The 300ms API delay simulates realistic network latency.
- Customer IDs 1–10 are the valid range; requests outside this range return 404.
- Dark mode is CSS-only (system preference via `prefers-color-scheme`).
