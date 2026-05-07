import { headers } from "next/headers";
import type { ApiResponse } from "@/types/api";

export async function fetchApi<T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const requestHeaders = await headers();
    const host = requestHeaders.get("host") ?? "localhost:3000";
    const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";
    const response = await fetch(`${protocol}://${host}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...init?.headers
      },
      cache: "no-store"
    });

    return (await response.json()) as ApiResponse<T>;
  } catch {
    return {
      success: false,
      data: null,
      error: {
        message: "Unable to reach the application API.",
        code: "API_UNAVAILABLE"
      }
    };
  }
}
