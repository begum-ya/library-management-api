import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";
import { ApiError } from "../errors/ApiError";

export const validateBody =
  (schema: ObjectSchema) => (req: Request, _res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      throw ApiError.badRequest("Request body validation failed", {
        issues: error.details.map((d) => ({ message: d.message, path: d.path }))
      });
    }
    req.body = value; // sanitized
    next();
  };
