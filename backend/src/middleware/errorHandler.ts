import type { ErrorRequestHandler } from "express";
import type { ApiErrorResponse } from "../types/dish";

export const errorHandler: ErrorRequestHandler<
  unknown,
  ApiErrorResponse
> = (error, _request, response, _next) => {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  console.error(error);

  response.status(500).json({
    success: false,
    message
  });
};
