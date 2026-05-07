import type { NextResponse } from "next/server";
import { errorResponse, successResponse } from "@/lib/api-response";
import { getDatabase } from "@/lib/db";
import type { ApiResponse } from "@/types/api";
import type { Tour } from "@/types/tour";

export async function GET(): Promise<NextResponse<ApiResponse<Tour[]>>> {
  try {
    const database = await getDatabase();
    const tours = database.data.tours.filter((tour) => tour.isAvailable);

    return successResponse<Tour[]>(tours);
  } catch {
    return errorResponse<Tour[]>("Unable to load tour packages.", 500, "TOURS_READ_FAILED");
  }
}
