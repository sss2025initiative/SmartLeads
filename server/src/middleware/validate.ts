import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError';

/**
 * Validation middleware
 * Checks express-validator results and returns formatted errors
 */
export const validate = (req: Request, _res: Response, next: NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((error) => ({
      field: 'path' in error ? (error.path as string) : 'unknown',
      message: error.msg as string,
    }));

    next(ApiError.badRequest('Validation failed', formattedErrors));
    return;
  }

  next();
};
