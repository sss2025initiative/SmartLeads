import { Response } from 'express';
import { IApiResponse, IPaginationMeta } from '../types';

/**
 * Standardized API response helper
 * Ensures consistent response format across all endpoints
 */
export class ApiResponse {
  static success<T>(
    res: Response,
    data: T,
    message = 'Success',
    statusCode = 200,
    pagination?: IPaginationMeta
  ): Response {
    const response: IApiResponse<T> = {
      success: true,
      message,
      data,
    };

    if (pagination) {
      response.pagination = pagination;
    }

    return res.status(statusCode).json(response);
  }

  static created<T>(res: Response, data: T, message = 'Created successfully'): Response {
    return ApiResponse.success(res, data, message, 201);
  }

  static noContent(res: Response): Response {
    return res.status(204).send();
  }

  static error(
    res: Response,
    message: string,
    statusCode = 500,
    errors: Array<{ field: string; message: string }> = []
  ): Response {
    const response: IApiResponse<null> = {
      success: false,
      message,
    };

    if (errors.length > 0) {
      response.errors = errors;
    }

    return res.status(statusCode).json(response);
  }
}
