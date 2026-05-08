import postgres from "postgres";
import { getDatabase } from "@/lib/db";
import type { Booking } from "@/types/tour";

const postgresConnectionEnvKeys = [
  "DATABASE_URL",
  "POSTGRES_URL",
  "POSTGRES_PRISMA_URL",
  "POSTGRES_URL_NON_POOLING"
] as const;

let sqlClient: postgres.Sql | null = null;
let isBookingsTableReady = false;

export class BookingStorageConfigurationError extends Error {
  constructor() {
    super("Persistent booking storage is not configured. Set DATABASE_URL or POSTGRES_URL.");
    this.name = "BookingStorageConfigurationError";
  }
}

function getPostgresConnectionString(): string | undefined {
  for (const envKey of postgresConnectionEnvKeys) {
    const connectionString = process.env[envKey];

    if (connectionString) {
      return connectionString;
    }
  }

  return undefined;
}

function getPostgresClient(): postgres.Sql | null {
  const connectionString = getPostgresConnectionString();

  if (!connectionString) {
    return null;
  }

  sqlClient ??= postgres(connectionString, {
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false
  });

  return sqlClient;
}

async function ensureBookingsTable(sql: postgres.Sql): Promise<void> {
  if (isBookingsTableReady) {
    return;
  }

  await sql`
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
    )
  `;

  isBookingsTableReady = true;
}

async function saveBookingToPostgres(sql: postgres.Sql, booking: Booking): Promise<void> {
  await ensureBookingsTable(sql);

  await sql`
    INSERT INTO bookings (
      id,
      tour_id,
      tour_slug,
      guest_name,
      email,
      travel_date,
      party_size,
      notes,
      status,
      created_at
    )
    VALUES (
      ${booking.id},
      ${booking.tourId},
      ${booking.tourSlug},
      ${booking.guestName},
      ${booking.email},
      ${booking.travelDate},
      ${booking.partySize},
      ${booking.notes},
      ${booking.status},
      ${booking.createdAt}
    )
  `;
}

async function saveBookingToLocalJson(booking: Booking): Promise<void> {
  const database = await getDatabase();

  database.data.bookings.unshift(booking);
  await database.write();
}

export async function saveBooking(booking: Booking): Promise<void> {
  const sql = getPostgresClient();

  if (sql) {
    await saveBookingToPostgres(sql, booking);
    return;
  }

  if (process.env.VERCEL === "1") {
    throw new BookingStorageConfigurationError();
  }

  await saveBookingToLocalJson(booking);
}
