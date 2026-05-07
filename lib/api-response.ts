import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types/api";

export function successResponse<T>(data: T, init?: ResponseInit): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      error: null
    },
    init
  );
}

export function errorResponse<T = never>(
  message: string,
  status: number,
  code: string
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: false,
      data: null,
      error: {
        message,
        code
      }
    } satisfies ApiResponse<T>,
    {
      status
    }
  );
}
