import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest, IUserPayload } from '../types';
import { ApiError } from '../utils/ApiError';

/**
 * Authentication middleware
 * Verifies JWT token and attaches user payload to request
 */
export const authenticate = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw ApiError.unauthorized('Access denied. No token provided.');
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      throw ApiError.unauthorized('Access denied. Invalid token format.');
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw ApiError.internal('JWT_SECRET is not configured');
    }

    const decoded = jwt.verify(token, jwtSecret) as IUserPayload;

    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      next(ApiError.unauthorized('Invalid token.'));
      return;
    }

    if (error instanceof jwt.TokenExpiredError) {
      next(ApiError.unauthorized('Token expired. Please login again.'));
      return;
    }

    next(ApiError.unauthorized('Authentication failed.'));
  }
};
