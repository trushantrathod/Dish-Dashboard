import type { Request, Response } from "express";
import type { ApiErrorResponse } from "../types/dish";

export const notFound = (
  request: Request,
  response: Response<ApiErrorResponse>
): void => {
  response.status(404).json({
    success: false,
    message: `Route not found: ${request.method} ${request.originalUrl}`
  });
};
