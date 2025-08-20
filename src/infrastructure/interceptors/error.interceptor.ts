import { type NextFunction, type Request, type Response } from "express";
import { BaseException } from "../../domain/exceptions";
import { ZodError } from "zod";

export function errorInterceptor(
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  if (error instanceof BaseException) {
    return response.status(error.statusCode).json({
      status: "Error",
      type: error.name,
      message: _safeJson(error.message),
    });
  }

  if (error instanceof ZodError) {
    return response.status(400).json({
      status: "Validation error",
      message: error.issues,
    });
  }

  return response.status(500).json({
    status: "Error",
    message: "Internal Server Error",
  });
}

const _safeJson = (msg?: string) => {
  try {
    return JSON.parse(msg ?? "");
  } catch {
    return msg;
  }
};
