import { type ZodType } from "zod";
import { type Request, type Response, NextFunction } from "express";
import { BadRequestException } from "../../domain/exceptions";

export function ValidateBody(schema: ZodType) {
  return function (
    _target: any,
    _propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const req: Request = args[0];
      const res: Response = args[1];

      const result = schema.safeParse(req.body);
      if (!result.success) {
        throw new BadRequestException(result.error.message, result.error.stack);
      }
      req.body = result.data;

      return await originalMethod.apply(this, args);
    };

    return descriptor;
  };
}
