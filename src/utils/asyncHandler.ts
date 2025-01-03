import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wraps an async function and forwards errors to Express error handler.
 * @param fn - An async Express route handler
 */
export const asyncHandler = (fn: RequestHandler): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
