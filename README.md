# Yellow Fiber

Company landing page for **Yellow Fiber**, an internet service provider for homes and businesses under **PT. Bina Solusi Sejahtera**.

Built with Next.js 16 (App Router, Cache Components, Partial Prefetching), React 19, Tailwind CSS v4, selected [React Bits](https://reactbits.dev/) source components, and MapLibre GL with OpenFreeMap tiles derived from OpenStreetMap.

The marketing site uses a flat white canvas, the official Yellow Fiber palette (`#FFCC03`, `#00ABE4`, `#3D8AC9`, `#DBE8F1`, `#1F3D63`, `#F3F4F6`), the original yellow wordmark with a separate two-line tagline, a white header with navy navigation, fluid brand curves, and a single dark coverage console in the hero.

## Run locally

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
bun run lint
bun run build
```

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the public origin used for metadata, canonical URLs, the sitemap, and robots.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Without it, the site falls back to `http://localhost:3000`.

## Brand assets

The official logo source is stored at `assets/brand/yellow-fiber-logo.png`. It is the transparent PNG supplied for this project; no SVG logo is recreated.

Generate the runtime assets:

```bash
bun run assets:brand
```

This produces:

- `public/brand/yellow-fiber-wordmark.webp` — wordmark used everywhere in the UI.
- `public/brand/yellow-fiber-wordmark.png` — PNG fallback of the wordmark.
- `public/brand/yellow-fiber-wordmark-og.png` — optimized wordmark used by the generated OG image.
- `public/brand/yellow-fiber-logo.webp` — original full lockup, retained as an archive asset and not used in the UI.
- `public/brand/yellow-fiber-logo.png` — PNG fallback copy of the original lockup.
- `app/icon.png` — favicon generated from the official wordmark on `#1F3D63`.

The tagline is always rendered as separate text, never as part of the logo image. The wordmark variant is derived from the supplied PNG through alpha processing, preserving the original yellow/cyan lettering rather than redrawing it.

The hero and decorative UI ribbons are sourced from `assets/brand/cover-visual.svg`:

- `assets/brand/cover-visual.svg` — editable source artwork.
- `public/brand/cover-visual.svg` — cleaned runtime asset with brand-aligned yellow/cyan and the original orange accents.
- `bun run assets:cover` regenerates the runtime SVG from the source.

Brand rules applied in the UI: wordmark-only logo, separate “Beyond Every / Connection” tagline, yellow logo on dark or white surfaces without extra dark plaques, fluid ribbon curves instead of orbit rings, and Poppins typography. Base navigation/control surfaces use the yellow primary color on a white header; the hero console and 404 art remain navy so the colored wordmark stays legible.

## Coverage data

The province and regency dataset is generated from the MIT-licensed `cahyadsn/wilayah` dataset (Kepmendagri 2025) and stored in `lib/data/regions.json`.

```bash
bun run data:regions
```

The coverage checker marks 186 regencies as available so the interactive data matches the public coverage metric. Homepass values are allocated illustratively to total 2,636,582.

The map uses MapLibre GL. Its worker is served from `public/maplibre/maplibre-gl-worker.mjs`; refresh it when upgrading `maplibre-gl`:

```bash
cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs public/maplibre/maplibre-gl-worker.mjs
```

All packages, prices, promotions, news, contact details, and form submissions are illustrative demo content. The contact and portal forms do not send data to a server.
