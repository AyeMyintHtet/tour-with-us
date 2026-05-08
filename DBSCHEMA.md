# Tour JSON Schema

`data/db.json` is the current local database. It must stay aligned with `types/tour.ts` and should only be read or written through route handlers or Server Actions.

On Vercel, booking writes use Postgres instead of `data/db.json` because the deployed filesystem is read-only. Configure `DATABASE_URL` or `POSTGRES_URL` to enable persistent deployed bookings.

## Tour

```ts
export interface TourImage {
  url: string;
  alt: string;
}

export interface TourExperienceDetail {
  title: string;
  description: string;
}

export interface TourItineraryItem {
  day: string;
  title: string;
  description: string;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  duration: string;
  maxCapacity: number;
  location: string;
  images: TourImage[];
  amenities: string[];
  highlights: string[];
  experienceDetails: TourExperienceDetail[];
  itinerary: TourItineraryItem[];
  planningNotes: TourExperienceDetail[];
  availabilityLabel?: string;
  availabilityNote?: string;
  isAvailable: boolean;
}
```

## Booking

```ts
export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string;
  tourId: string;
  tourSlug: string;
  guestName: string;
  email: string;
  travelDate: string;
  partySize: number;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}
```

## Deployed Booking Table

The `/api/bookings` route creates this Postgres table automatically when deployed storage is configured:

```sql
CREATE TABLE IF NOT EXISTS bookings (
  id text PRIMARY KEY,
  tour_id text NOT NULL,
  tour_slug text NOT NULL,
  guest_name text NOT NULL,
  email text NOT NULL,
  travel_date text NOT NULL,
  party_size integer NOT NULL,
  notes text NOT NULL,
  status text NOT NULL,
  created_at timestamptz NOT NULL
);
```
