// src/common/filters/http-exception.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
/**
 * Global exception filter that handles all exceptions thrown in the application.
 *
 * Catches exceptions and converts them into appropriate HTTP responses with status codes.
 * For HttpException instances, uses the exception's status code and message. For all other
 * exceptions, responds with an INTERNAL_SERVER_ERROR status code.
 *
 * The response includes:
 * - statusCode: HTTP status code
 * - timestamp: ISO 8601 formatted timestamp of when the error occurred
 * - path: The URL path where the error occurred
 * - message: Error message (extracted from HttpException response or generic message)
 *
 * All exceptions are logged to the console for internal monitoring purposes.
 *
 * @implements {ExceptionFilter}
 *
 * @example
 * // Register the filter globally in main.ts
 * app.useGlobalFilters(new AllExceptionsFilter());
 */
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // Log the error for internal monitoring
    console.error(exception);

    response.status(status).json({
      error: true,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      // Customize this to hide technical details from the frontend
      message: typeof message === 'string' ? message : (message as any).message,
    });
  }
}
