# TOUR-With-Us

TOUR-With-Us is a luxury tour package sales application for private travel experiences, yacht charters, cultural immersions, wellness retreats, and bespoke travel journeys.

## Used For

- Selling curated private tour packages.
- Showing premium destinations with high-resolution travel photography.
- Capturing booking hold requests before travel team confirmation.
- Iterating quickly on tour and booking data through local JSON storage.

## Purpose

The project is built to feel like a high-end travel product: quiet, polished, image-led, and direct. Travelers should be able to understand each package, compare core details, and request a private booking hold without friction.

## Target Audience

- High-end travelers.
- Couples, families, and private groups.
- Travelers who value privacy, hosted access, premium service, and flexible pacing.
- Travel teams that need a clear first-step booking request flow.

## Visual Direction

The interface uses a luxury editorial style: large photography, serif display headings, restrained navigation, generous whitespace, and warm natural accents. The UI should avoid generic placeholders, vector-heavy decoration, and crowded sales layouts.

## Color Codes

| Token | Hex | Usage |
| --- | --- | --- |
| Background | `#fbf8f1` | Main page background |
| Foreground | `#1f261f` | Primary text |
| Muted | `#746f65` | Secondary copy |
| Forest | `#1d2a24` | Header, footer, dark hero overlays |
| Moss | `#6d7b54` | Success and quiet status accents |
| Gold | `#c79a46` | Premium accent, labels, highlights |
| Linen | `#f4ecdc` | Soft section and image placeholder tone |
| Clay | `#b0664f` | Warm action and location accent |

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- `next-intl` for internationalization
- `lowdb` for JSON-first local data storage
- Postgres for persistent deployed booking requests
- Lenis for smooth scrolling and anchor navigation
- Framer Motion for section-by-section entrance and image motion
- Lucide React for icons
- Next Image for optimized remote photography
- ESLint with Next.js rules

## Brand Assets

- Logo mark: `public/brand/tour-with-us-logo.png`
- Source generated image: `public/brand/tour-with-us-logo-source.png`
- Contact email: `info@tourwithus.com`

## Project Flow

1. The localized homepage loads available tours from `/api/tours`.
2. Tour cards link to localized detail routes at `/en/tours/[slug]`.
3. Detail pages fetch data through `/api/tours/[slug]`.
4. Booking requests submit through a Server Action.
5. The Server Action posts to `/api/bookings`.
6. API routes validate data and return the standard `ApiResponse<T>` shape.
7. Local development writes bookings to `data/db.json`; deployed Vercel environments write bookings to Postgres when `DATABASE_URL` or `POSTGRES_URL` is configured.

## Deployed Booking Storage

`data/db.json` is only a local development database. Vercel Functions run with a read-only project filesystem, so deployed booking requests need persistent storage outside the repository.

For Vercel:

1. Create a Postgres database from Vercel Marketplace, Neon, Supabase, or another hosted Postgres provider.
2. Add the connection string to the Vercel project as `DATABASE_URL` or `POSTGRES_URL`.
3. Redeploy the app.

The `/api/bookings` route creates the `bookings` table automatically on the first deployed booking request.

## Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000/en`.

## Verification

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## Architecture Rules

Future changes must follow `RULES.md`: API-first data access, centralized shared types, no `any`, i18n translation keys for UI strings, `next/image` for all media, and luxury UI standards with real high-resolution photography.
