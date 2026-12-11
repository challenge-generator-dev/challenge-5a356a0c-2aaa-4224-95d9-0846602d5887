import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { OrderConflictError, OrderError, OrderNotFoundError, OrderError as OrderPersistenceError, OrderValidationError } from '../../domain/orders/order.errors';
import { ErrorResponseDto } from './order-http.dto';

interface ResolvedHttpError {
  readonly status: number;
  readonly body: ErrorResponseDto;
}

const INTERNAL_ERROR_MESSAGE = 'Ocurrio un error interno al procesar la solicitud.';
const PERSISTENCE_ERROR_MESSAGE = 'No fue posible completar la operacion sobre las ordenes.';

/**
 * Traduce errores de dominio, persistencia y HTTP al contrato de error del API.
 * Los fallos internos se registran en el servidor sin exponer detalles al cliente.
 */
@Catch()
export class OrderExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(OrderExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();
    const resolved = this.resolve(exception);

    this.logFailure(exception, request, resolved);

    response.status(resolved.status).json(resolved.body);
  }

  private resolve(exception: unknown): ResolvedHttpError {
    if (exception instanceof OrderValidationError) {
      return this.fromDomainError(HttpStatus.BAD_REQUEST, exception);
    }

    if (exception instanceof OrderNotFoundError) {
      return this.fromDomainError(HttpStatus.NOT_FOUND, exception);
    }

    if (exception instanceof OrderConflictError) {
      return this.fromDomainError(HttpStatus.CONFLICT, exception);
    }

    if (exception instanceof OrderPersistenceError) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        body: buildErrorBody('ORDER_PERSISTENCE_ERROR', PERSISTENCE_ERROR_MESSAGE, []),
      };
    }

    if (exception instanceof OrderError) {
      return this.fromDomainError(HttpStatus.BAD_REQUEST, exception);
    }

    if (exception instanceof HttpException) {
      return this.fromHttpException(exception);
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      body: buildErrorBody('INTERNAL_ERROR', INTERNAL_ERROR_MESSAGE, []),
    };
  }

  private fromDomainError(status: number, error: OrderError): ResolvedHttpError {
    const details = Array.isArray(error.details) ? [...error.details] : [];
    return {
      status,
      body: buildErrorBody(error.code, error.message, details),
    };
  }

  private fromHttpException(exception: HttpException): ResolvedHttpError {
    const status = exception.getStatus();
    const raw: unknown = exception.getResponse();

    if (isContractError(raw)) {
      return {
        status,
        body: buildErrorBody(raw.code, raw.message, raw.details),
      };
    }

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      return {
        status,
        body: buildErrorBody(httpStatusToCode(status), INTERNAL_ERROR_MESSAGE, []),
      };
    }

    const message = extractHttpMessage(raw) ?? exception.message;
    return {
      status,
      body: buildErrorBody(httpStatusToCode(status), message, extractHttpDetails(raw)),
    };
  }

  private logFailure(
    exception: unknown,
    request: Request,
    resolved: ResolvedHttpError,
  ): void {
    const route = request.method + ' ' + (request.originalUrl ?? request.url);

    if (resolved.status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      this.logger.error(
        route + ' respondio ' + resolved.status + ' (' + resolved.body.code + ')',
        stack,
      );
      return;
    }

    this.logger.warn(
      route + ' respondio ' + resolved.status + ' (' + resolved.body.code + ')',
    );
  }
}

function isContractError(
  value: unknown,
): value is { code: string; message: string; details: string[] } {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    Array.isArray(candidate.details) &&
    candidate.details.every((detail) => typeof detail === 'string')
  );
}

function extractHttpMessage(raw: unknown): string | undefined {
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw;
  }

  if (raw && typeof raw === 'object') {
    const message = (raw as Record<string, unknown>).message;

    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }

    if (Array.isArray(message)) {
      const first = message.find(
        (item): item is string => typeof item === 'string' && item.trim().length > 0,
      );
      if (first) {
        return first;
      }
    }
  }

  return undefined;
}

function extractHttpDetails(raw: unknown): string[] {
  if (!raw || typeof raw !== 'object') {
    return [];
  }

  const message = (raw as Record<string, unknown>).message;
  if (!Array.isArray(message)) {
    return [];
  }

  return message.filter(
    (item): item is string => typeof item === 'string' && item.trim().length > 0,
  );
}

function httpStatusToCode(status: number): string {
  switch (status) {
    case HttpStatus.BAD_REQUEST:
      return 'BAD_REQUEST';
    case HttpStatus.UNAUTHORIZED:
      return 'UNAUTHORIZED';
    case HttpStatus.FORBIDDEN:
      return 'FORBIDDEN';
    case HttpStatus.NOT_FOUND:
      return 'NOT_FOUND';
    case HttpStatus.CONFLICT:
      return 'CONFLICT';
    case HttpStatus.UNPROCESSABLE_ENTITY:
      return 'UNPROCESSABLE_ENTITY';
    case HttpStatus.SERVICE_UNAVAILABLE:
      return 'SERVICE_UNAVAILABLE';
    default:
      return status >= HttpStatus.INTERNAL_SERVER_ERROR
        ? 'INTERNAL_ERROR'
        : 'HTTP_' + status;
  }
}

function buildErrorBody(
  code: string,
  message: string,
  details: readonly string[],
): ErrorResponseDto {
  return {
    code,
    message,
    details: [...details],
  } as ErrorResponseDto;
}