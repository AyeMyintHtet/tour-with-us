import type { NextRequest, NextResponse } from "next/server";
import { errorResponse, successResponse } from "@/lib/api-response";
import { getDatabase } from "@/lib/db";
import type { ApiResponse } from "@/types/api";
import type { Tour } from "@/types/tour";

interface TourRouteContext {
  params: Promise<{
    slug: string;
  }>;
}

export async function GET(
  _request: NextRequest,
  context: TourRouteContext
): Promise<NextResponse<ApiResponse<Tour>>> {
  try {
    const { slug } = await context.params;
    const database = await getDatabase();
    const tour = database.data.tours.find((item) => item.slug === slug && item.isAvailable);

    if (!tour) {
      return errorResponse<Tour>("Tour package was not found.", 404, "NOT_FOUND");
    }

    return successResponse<Tour>(tour);
  } catch {
    return errorResponse<Tour>("Unable to load this tour package.", 500, "TOUR_READ_FAILED");
  }
}
