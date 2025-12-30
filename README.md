# Turbopack icon loop repro

## Goal
Reproduce a Turbopack dev-server loop when a nested App Router icon file lives under
`src/app/nested/<route>/icon.png` while the root icon is served from `public/` (`favicon.ico`).
The nested layout also exports `metadata.icons` and points to `/nested/icon-repro/icon.png`.

## Local (host) steps
1. Install deps
   - `npm install` or `bun install`
2. Start with Turbopack
   - `npm run dev` (or `bun run dev`)
3. Open `http://localhost:3000/nested/icon-repro`
   - Check whether the “Compiling…” indicator never stops and CPU spikes.

## Docker (bun-based, recommended for reproduction)
1. Build and start
   - `docker compose up --build`
2. Open `http://localhost:3001/nested/icon-repro`

## Comparison (Webpack)
- `npm run dev:webpack` (or `bun run dev:webpack`)

## Workaround check
Move `src/app/nested/icon-repro/icon.png` to `public/nested/icon-repro/icon.png` (or rename
`public/nested/icon-repro/icon-public.png` to `icon.png`) and confirm the issue disappears.
(This repo keeps the nested icon in `src/app/` on purpose.)

## Icon file notes
- `public/favicon.ico` is the root icon.
- `public/nested/icon-repro/icon-public.png` is a copy of the nested icon kept out of the
  `/nested/icon-repro/icon.png` URL to avoid shadowing the App Router icon route.
- `src/app/nested/icon-repro/icon.png` is the nested route icon (App Router file convention).
- `src/app/nested/icon-repro/icon-valid.png` is a known-good PNG kept for quick swaps.
- `src/app/nested/icon-repro/original-icon.png` preserves the original asset used in the app.
  You can swap it in to test whether the original image data affects reproduction.

## Icon usage note
`src/app/nested/icon-repro/page.tsx` imports `./icon.png` and renders a small preview
to force the module image pipeline in addition to the metadata icon route.

## Database note
A minimal Postgres service is included in `docker-compose.yml` to mirror the original
server-side DB access on the nested page. The `/nested/icon-repro` page runs a tiny query
and displays the count (or "unavailable" if the DB is down).

## Server actions note
A minimal server action and client form are included to mirror the original
server action + `useActionState` flow.

## Nested routes note
Additional nested routes (`/nested/icon-repro/closed`, `/nested/icon-repro/complete`) are included
to mirror the original structure.

## Route config note
`src/app/nested/icon-repro/layout.tsx` exports `dynamic = "force-dynamic"` to keep the
nested segment fully dynamic while testing icon behavior.

## Root layout note
The root layout uses `next/font/google` (Geist) and includes a simple theme provider
and script to mimic the original app structure.

## Route group note
The root page lives under `src/app/(brand)/(with-footer)/page.tsx` with two group
layouts to mirror the original route group structure.

## Middleware note
A minimal `middleware.ts` is included to mirror environments where middleware
runs for icon requests (excluding `_next/*` and common static files).

## Next config note
`next.config.ts` mirrors the original app: it sets `turbopack.root`,
optionally uses a test `distDir`, and enables `output: standalone` outside tests.
