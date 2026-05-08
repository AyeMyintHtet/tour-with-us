import type { NextRequest, NextResponse } from "next/server";
import { errorResponse, successResponse } from "@/lib/api-response";
import { BookingStorageConfigurationError, saveBooking } from "@/lib/booking-storage";
import { getDatabase } from "@/lib/db";
import type { ApiResponse } from "@/types/api";
import type { Booking, BookingRequest } from "@/types/tour";

export const runtime = "nodejs";

function isBookingPayload(payload: unknown): payload is BookingRequest {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const candidate = payload as Partial<BookingRequest>;

  return (
    typeof candidate.tourId === "string" &&
    typeof candidate.tourSlug === "string" &&
    typeof candidate.guestName === "string" &&
    typeof candidate.email === "string" &&
    typeof candidate.travelDate === "string" &&
    typeof candidate.partySize === "number" &&
    typeof candidate.notes === "string"
  );
}

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<Booking>>> {
  try {
    const payload = (await request.json()) as unknown;

    if (!isBookingPayload(payload)) {
      return errorResponse<Booking>("Booking details are incomplete.", 400, "MISSING_FIELDS");
    }

    const database = await getDatabase();
    const tour = database.data.tours.find((item) => item.id === payload.tourId && item.slug === payload.tourSlug);

    if (!tour || !tour.isAvailable) {
      return errorResponse<Booking>("This tour is not available.", 404, "TOUR_UNAVAILABLE");
    }

    if (payload.partySize < 1 || payload.partySize > tour.maxCapacity) {
      return errorResponse<Booking>("Guest count exceeds this package capacity.", 400, "INVALID_PARTY_SIZE");
    }

    const trimmedName = payload.guestName.trim();
    const trimmedEmail = payload.email.trim();
    const trimmedDate = payload.travelDate.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDate) {
      return errorResponse<Booking>("Booking details are incomplete.", 400, "MISSING_FIELDS");
    }

    const booking: Booking = {
      id: `bk-${crypto.randomUUID().slice(0, 8)}`,
      tourId: payload.tourId,
      tourSlug: payload.tourSlug,
      guestName: trimmedName,
      email: trimmedEmail,
      travelDate: trimmedDate,
      partySize: payload.partySize,
      notes: payload.notes.trim(),
      status: "pending",
      createdAt: new Date().toISOString()
    };

    await saveBooking(booking);

    return successResponse<Booking>(booking, { status: 201 });
  } catch (error) {
    console.error("Booking create failed", error);

    if (error instanceof BookingStorageConfigurationError) {
      return errorResponse<Booking>(
        "Booking storage is not configured for this deployment.",
        500,
        "BOOKING_STORAGE_NOT_CONFIGURED"
      );
    }

    return errorResponse<Booking>("Unable to save this booking request.", 500, "BOOKING_CREATE_FAILED");
  }
}
