import { Request, Response, NextFunction } from 'express';
import { ZodType, ZodError } from 'zod';

export const validateBody = (schema: ZodType<any, any, any>) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error: any) {
      if (error instanceof ZodError || (error && Array.isArray(error.issues))) {
        const issues = error.issues || error.errors || [];
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: issues.map((err: any) => ({
            field: Array.isArray(err.path) ? err.path.join('.') : String(err.path),
            message: err.message,
          })),
        });
        return;
      }
      next(error);
    }
  };
};
