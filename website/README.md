# WoT Website

The official [W3C Web of Things](https://www.w3.org/WoT/) website, built with **Next.js 16** (App Router), **Joy UI**, and **TypeScript**.

## Setup & Running

### Prerequisites

- [Node.js](https://nodejs.org/) (v20.9 or later)
- npm (bundled with Node.js)

### Install Dependencies

```bash
cd website
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Pages auto-refresh on file changes.

### Production Server

```bash
npm run build
npm start
```

Deploy to a Node.js host that can run the Next.js server. GitHub Pages cannot serve this build.

## Project Structure

```
website/
├── app/                    # Next.js App Router - pages, layouts and components
│   ├── _theme/             # Joy UI theme configuration and registry
│   │   ├── theme.ts        # Brand color palette customization
│   │   └── ThemeRegistry.tsx  # Emotion cache + CssVarsProvider setup
│   └── [lang]/             # All routes, prefixed with the locale (/en, /de, /zh, /ru)
│       ├── layout.tsx      # Root layout (navbar, footer, theme, dictionary provider)
│       ├── page.tsx        # Home page
│       ├── error.tsx       # Global error boundary
│       └── not-found.tsx   # Custom 404 page
├── lib/                    # Data sets, utilities, and generated content
│   └── i18n/               # Locales, dictionaries and translation helpers
├── public/                 # Static assets
├── proxy.ts                # Redirects URLs without a locale to the visitor's language
└── next.config.ts          # Next.js configuration (redirects, basePath, typed routes)

```

---

## Internationalization

The site uses the native Next.js approach: every route lives under `app/[lang]`, and `proxy.ts` redirects URLs without a locale prefix (e.g. `/videos`) to the language chosen in the language switcher (cookie) or the best match of the browser's `Accept-Language` header.

- **Locales** are listed in `lib/i18n/config.ts`.
- **Dictionaries** are in `lib/i18n/dictionaries/`. `en.ts` is the source of truth; TypeScript reports keys missing in other languages.
- **Server components** load texts with `getI18n(params)`, **client components** with the `useDictionary()` and `useLocale()` hooks.
- **Data in `lib/*.ts`** (task forces, community groups, use cases, ...) stays in English. Its translations are optional entries in the dictionaries, keyed by the English name or id, so new entries are shown in English until translated.
- **Internal links** use paths without a locale (`AppPath`); `LinkButton`, `StyledLink` and `localizePath()` add the current locale.

To add a language: add it to `LOCALES` and `LOCALE_NAMES`, create its dictionary, and register it in `lib/i18n/dictionaries.ts`.

---

## Component Library - Joy UI

The project uses [**Joy UI**](https://mui.com/joy-ui/getting-started/) as its component library. Joy UI was chosen because it:

- Prioritises **accessibility** out of the box (ARIA attributes, keyboard navigation, focus management).
- Comes with a **standardized design language** that ensures visual consistency.
- Provides built-in **CSS variables** and theming capabilities.

### Theme Customization

The brand color palette is customized in [`app/_theme/theme.ts`](app/_theme/theme.ts) via `extendTheme()`. This is where primary colors, color schemes, and other design tokens live.

The theme is applied application-wide through `ThemeRegistry.tsx`, which sets up the Emotion cache and `CssVarsProvider`.

## Icons - Lucide

All icons are sourced from [**Lucide**](https://lucide.dev/) via the `lucide-react` package. Lucide provides a comprehensive set of clean, consistent, open-source icons.

Browse available icons at: https://lucide.dev/icons

## Next.js Essentials

This project is built on [Next.js](https://nextjs.org/) with the **App Router**, which provides a built-in file-system-based routing system.

### Base Path

Set `BASE_PATH=/WoT` in both the build and server environments to serve the site under `/WoT`. Leave it unset in both to serve from the domain root. Next.js applies the base path to both sides of internal redirects.

### Server vs. Client Rendering

Next.js maintains a separation between **server** and **client** components. By default, components are Server Components, which means they:

- Have zero JavaScript shipped to the browser.
- Cannot use hooks like `useState`, `useEffect`, or browser APIs.

Interactive components that require state, effects, or event handlers **must** include the `"use client"` directive at the top of the file. Learn more in the official documentation: [Client Components](https://nextjs.org/docs/app/building-your-application/rendering/client-components).

### Routing Conventions

| Convention                          | Effect                                                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `page.tsx` inside a folder          | Makes the folder a **navigable route** (e.g., `app/about/history/page.tsx` → `/about/history`)                           |
| `_folderName` (prefixed underscore) | **Excluded from the routing system** - used for colocated components and internal code (e.g., `_components/`, `_theme/`) |
| `layout.tsx`                        | Wraps all child routes in shared UI (navbar, footer, providers)                                                          |
| `error.tsx`                         | Error boundary for the route segment                                                                                     |
| `not-found.tsx`                     | Custom 404 page                                                                                                          |
| `[slug]`                            | Dynamic route segment (e.g., `task-forces/[slug]/page.tsx`)                                                              |

### Page-Specific Components

Custom components that are only relevant to a specific page should be stored in a `_components` folder **on the same routing level** as the page. For example:

```
app/
└── developers/
    └── tools/
        ├── _components/     # Components only used by the tools page
        │   ├── Filter.tsx
        │   └── ToolFilters.tsx
        └── page.tsx
```

## Design Standardization

### Page Layout

Use `<PageLayout />` for **every page**. It creates a consistent page structure with:

- A page **title**
- A **subtitle** beneath the title
- Standardized **spacing** and **max-width** for its children
- Optional **breadcrumb** navigation

```tsx
<PageLayout title="My Page" subtitle="A description of this page">
  {/* page content */}
</PageLayout>
```

### Page Sections

Use `<PageSection />` to divide page content into titled, visually separated blocks with a primary-colored heading and divider.

### Data Offloading

When a component needs to display a **static data set** (lists, tables, configuration objects), the data should be extracted into a separate `.ts` or `.tsx` file under `website/lib/`. This keeps page components focused on presentation:

```
lib/
├── articles.ts         # Article entries
├── events.ts           # WoT events
├── taskForces.ts       # Task force details
├── useCases.tsx        # Use case cards (TSX for icon components)
└── ...
```

Use `.tsx` when the data includes React nodes (e.g., icon components). Use `.ts` for plain data.

### Link Components

The project provides `<LinkButton />`, `<LinkCard />`, and `<StyledLink />` for navigation. These components accept two mutually exclusive props:

| Prop           | Usage                                                                                                                                                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `path`         | **Internal navigation** - uses Next.js `<Link>` with optimized client-side routing. The path is **typed** via `Route` from `next`, meaning TypeScript will only accept paths where a `page.tsx` already exists. This eliminates typos. |
| `external_url` | **External navigation** - renders a standard anchor tag pointing to an outside URL.                                                                                                                                                    |

```tsx
// Internal link (typed - only valid routes accepted)
<LinkButton path="/developers/tools">Tools</LinkButton>

// External link
<LinkButton external_url="https://www.w3.org/WoT/">W3C WoT</LinkButton>
```

> **Note:** `path` and `external_url` cannot be used at the same time. TypeScript enforces this via a discriminated union type.

### Typed Routes

The project has `typedRoutes: true` enabled in `next.config.ts`. This means Next.js generates type definitions for all valid routes at build time. Any `path` prop that points to a non-existent page will cause a TypeScript error, catching broken links at compile time rather than in production.

## Redirects

Legacy paths are listed in [`lib/redirects.ts`](lib/redirects.ts) and registered through `redirects()` in [`next.config.ts`](next.config.ts). Next.js responds with an HTTP `308 Permanent Redirect` before rendering, resolves path parameters such as `:slug`, and forwards query strings. Use canonical destinations for new internal links.

## Path Alias

The TypeScript config defines a path alias `@/*` that maps to the `website/` root. This allows clean imports:

```tsx
import { Navbar } from '@/app/_components/navbar/Navbar';
```

## CI/CD

GitHub Actions workflows (in `.github/workflows/`) handle:

- **`nextjs.yml`** - Checks that the Next.js production build succeeds with the `/WoT` base path.
- **`dev-tools.yml`** - Scrapes developer tool data and generates `lib/generated/devToolsOutput.json`.
