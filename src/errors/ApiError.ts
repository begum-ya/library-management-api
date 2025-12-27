export type ErrorCode =
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "USER_NOT_FOUND"
  | "INTERNAL_ERROR"
  | "BOOK_NOT_FOUND"
  | "BOOK_ALREADY_BORROWED"
  |"BORROWING_NOT_FOUND";

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: ErrorCode,
    message: string,
    public details?: Record<string, unknown>
  ) {
    super(message);
  }

  static badRequest(message: string, details?: Record<string, unknown>) {
    return new ApiError(400, "VALIDATION_ERROR", message, details);
  }

  static notFound(code: ErrorCode, message: string, details?: Record<string, unknown>) {
    return new ApiError(404, code, message, details);
  }
  static conflict(code: ErrorCode, message: string, details?: Record<string, unknown>) {
    return new ApiError(409, code, message, details);
  }
}
