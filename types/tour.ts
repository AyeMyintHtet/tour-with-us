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

export interface BookingRequest {
  tourId: string;
  tourSlug: string;
  guestName: string;
  email: string;
  travelDate: string;
  partySize: number;
  notes: string;
}

export interface BookingState {
  success: boolean;
  messageKey: string;
  bookingId?: string;
}

export interface TourDatabase {
  tours: Tour[];
  bookings: Booking[];
}
