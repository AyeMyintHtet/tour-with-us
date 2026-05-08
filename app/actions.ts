"use server";

import { fetchApi } from "@/lib/server-api";
import type { Booking, BookingRequest, BookingState } from "@/types/tour";

function parsePartySize(value: FormDataEntryValue | null): number {
  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function mapErrorCodeToMessageKey(code?: string): string {
  if (code === "MISSING_FIELDS") {
    return "errors.missingFields";
  }

  if (code === "TOUR_UNAVAILABLE") {
    return "errors.tourUnavailable";
  }

  if (code === "INVALID_PARTY_SIZE") {
    return "errors.invalidPartySize";
  }

  if (code === "BOOKING_STORAGE_NOT_CONFIGURED") {
    return "errors.storageUnavailable";
  }

  return "errors.generic";
}

export async function createBookingAction(
  _previousState: BookingState,
  formData: FormData
): Promise<BookingState> {
  const bookingRequest: BookingRequest = {
    tourId: formData.get("tourId")?.toString() ?? "",
    tourSlug: formData.get("tourSlug")?.toString() ?? "",
    guestName: formData.get("guestName")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    travelDate: formData.get("travelDate")?.toString() ?? "",
    partySize: parsePartySize(formData.get("partySize")),
    notes: formData.get("notes")?.toString() ?? ""
  };

  const response = await fetchApi<Booking>("/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookingRequest)
  });

  if (!response.success || !response.data) {
    return {
      success: false,
      messageKey: mapErrorCodeToMessageKey(response.error?.code)
    };
  }

  return {
    success: true,
    messageKey: "successMessage",
    bookingId: response.data.id
  };
}
