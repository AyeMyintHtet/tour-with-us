# Project Rules & Architecture Standards

## 1. Code Quality & React Standards
* **Understandable Naming:** Function and variable names must be explicit (e.g., `handleInstantBooking` instead of `submit`).
* **DRY Principle:** Extract recurring UI patterns into `@/components/common`.
* **Render Optimization:** Memoize expensive calculations. Keep client components small and as low in the component tree as possible.
* **Latest React Features:** Use `useOptimistic` for instant UI feedback during the booking flow, `useFormStatus` to handle pending states without manual state management, and Server Actions for data mutations.

## 2. API & Communication Architecture
* **API Abstraction:** Direct database calls from UI components are prohibited. All data fetching and mutations must flow through Next.js Route Handlers (`/app/api/...`).
* **Standardized Response Format:** Every API endpoint MUST return data using the strict `ApiResponse` wrapper interface to ensure predictable error handling.
* **HTTP Method Standards:** Use `GET` for retrieving data, `POST` for creating records, `PATCH` for partial updates, and `DELETE` for removing records.
* **Error Handling:** Endpoints must catch internal errors gracefully and return a structured error object with appropriate HTTP status codes (400, 404, 500) rather than crashing the server.

```typescript
// @/types/api.ts
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T | null;
  error: {
    message: string;
    code?: string; // e.g., 'NOT_FOUND', 'UNAUTHORIZED'
  } | null;
}
```

## 3. Database Strategy: JSON-First via API
* **Local Storage:** We currently utilize a local JSON structure for tour data and local booking data to prioritize rapid UI/UX iteration.
* **Deployed Booking Storage:** Production booking writes must use external Postgres storage through the booking API; Vercel deployments must not rely on writing to repository files.
* **Database Library:** Use `lowdb` for all JSON operations.
* **Encapsulation:** The `lowdb` instance must ONLY be imported and executed inside the `/api` route handlers or Next.js Server Actions. Client components fetch this data via standard `fetch` calls.
* **Data Integrity:** Even in JSON format, all entries must strictly follow the defined domain interfaces (e.g., `Tour`, `Booking`).

## 4. TypeScript Formation & Standards
* **Zero-Any Policy:** The use of `any` is strictly prohibited. All data shapes must be defined using `interface` or `type`.
* **Centralized Types:** All shared interfaces must reside in `@/types/`.
* **Strict Prop Typing:** Every component must have a defined `Props` interface.
* **Inferred Returns:** While TypeScript can infer, explicitly define return types for API functions and complex utility functions to improve maintainability.

## 5. SEO Essentials & Performance (Target: 90+ Lighthouse)
* **Dynamic Metadata:** Every route must implement `generateMetadata` to provide unique titles, descriptions, and Open Graph (OG) tags.
* **Image Optimization:** All media MUST use the `next/image` library with a descriptive `alt` attribute. Implement `placeholder="blur"` for luxury-level loading transitions, `loading="lazy"` for below-the-fold images, and `priority` for the LCP hero image.
* **Search Engine Discovery:** Maintain `robots.ts` to control crawler access, `sitemap.ts` to programmatically generate the site map, and include a `manifest.json` for PWA basics.
* **Lazy Loading:** Use React `Suspense` and Next.js `loading.tsx` for all data-heavy segments.

## 6. Luxury Aesthetic & UI/UX
* **Target Audience:** High-end travelers.
* **Styling:** Tailwind CSS. Emphasize whitespace, sophisticated typography (e.g., Serif headers), and high-resolution imagery.
* **Imagery Rule:** This project does not provide proprietary images. Developers must source high-resolution, contextually accurate photography (e.g., via Unsplash, Freepik) for all cards and blocks. Vector illustrations or generic placeholders are strictly forbidden.

## 7. Internationalization (i18n) Standard
* **Standardization:** Implement `next-intl` (or a similar standard library) from the start, setting English as the default.
* **No Hardcoding:** Every string—from buttons to descriptions—must be retrieved via translation keys (e.g., `t('booking.instant')`) referencing the JSON dictionaries to allow seamless addition of future languages.
