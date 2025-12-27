import type { ErrorRequestHandler } from "express";
import { ApiError } from "../errors/ApiError";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details ? { details: err.details } : {})
      }
    });
    return;
  }

  console.error(err);

  res.status(500).json({
    error: { code: "INTERNAL_ERROR", message: "Internal Server Error" }
  });
};
