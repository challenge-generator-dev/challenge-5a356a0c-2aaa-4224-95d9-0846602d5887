// Jerarquía de errores de dominio de órdenes. Cada error se traduce a un código estable que la capa HTTP expone.

export type OrderErrorCode =
  | 'ORDER_VALIDATION_ERROR'
  | 'ORDER_NOT_FOUND'
  | 'ORDER_CONFLICT'
  | 'ORDER_VERSION_CONFLICT'
  | 'ORDER_ALREADY_EXISTS'
  | 'ORDER_PERSISTENCE_ERROR';

export interface OrderErrorBody {
  code: string;
  message: string;
  details: string[];
}

export abstract class OrderError extends Error {
  abstract readonly code: OrderErrorCode;
  readonly details: string[];

  protected constructor(message: string, details: readonly string[] = [], cause?: unknown) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = new.target.name;
    this.details = [...details];
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): OrderErrorBody {
    return {
      code: this.code,
      message: this.message,
      details: [...this.details],
    };
  }
}

export class OrderValidationError extends OrderError {
  readonly code = 'ORDER_VALIDATION_ERROR' as const;

  constructor(detailsOrMessage: string | readonly string[] = [], message?: string) {
    const details = Array.isArray(detailsOrMessage) ? [...detailsOrMessage] : [];
    const resolvedMessage =
      message ??
      (typeof detailsOrMessage === 'string'
        ? detailsOrMessage
        : 'La orden contiene datos inválidos.');
    super(resolvedMessage, details);
  }
}

export class OrderNotFoundError extends OrderError {
  readonly code = 'ORDER_NOT_FOUND' as const;
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(message ?? `No existe una orden con identificador "${orderId}".`, [
      `orderId: ${orderId}`,
    ]);
    this.orderId = orderId;
  }
}

export class OrderConflictError extends OrderError {
  readonly code: OrderErrorCode = 'ORDER_CONFLICT';

  constructor(message: string, details: readonly string[] = [], cause?: unknown) {
    super(message, details, cause);
  }
}

export class OrderVersionConflictError extends OrderConflictError {
  readonly code = 'ORDER_VERSION_CONFLICT' as const;
  readonly orderId: string;
  readonly expectedVersion: number;
  readonly actualVersion?: number;

  constructor(orderId: string, expectedVersion: number, actualVersion?: number) {
    const currentDescription =
      actualVersion === undefined ? 'una versión distinta' : `la versión ${actualVersion}`;
    super(
      `La orden "${orderId}" fue modificada por otro proceso; se esperaba la versión ${expectedVersion} y existe ${currentDescription}.`,
      [
        `orderId: ${orderId}`,
        `expectedVersion: ${expectedVersion}`,
        ...(actualVersion === undefined ? [] : [`actualVersion: ${actualVersion}`]),
      ],
    );
    this.orderId = orderId;
    this.expectedVersion = expectedVersion;
    this.actualVersion = actualVersion;
  }
}

export class OrderAlreadyExistsError extends OrderConflictError {
  readonly code = 'ORDER_ALREADY_EXISTS' as const;
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(message ?? `Ya existe una orden con identificador "${orderId}".`, [
      `orderId: ${orderId}`,
    ]);
    this.orderId = orderId;
  }
}

export interface OrderPersistenceContext {
  message?: string;
  orderId?: string;
  operation?: string;
  cause?: unknown;
  details?: readonly string[];
}

const DEFAULT_PERSISTENCE_MESSAGE = 'No se pudo completar la operación de persistencia de órdenes.';

function normalizePersistenceContext(
  contextOrCause?: unknown,
  explicitCause?: unknown,
): OrderPersistenceContext {
  if (typeof contextOrCause === 'string') {
    return { orderId: contextOrCause, cause: explicitCause };
  }
  if (contextOrCause instanceof Error) {
    return { cause: contextOrCause };
  }
  if (contextOrCause !== null && typeof contextOrCause === 'object') {
    return contextOrCause as OrderPersistenceContext;
  }
  return { cause: explicitCause };
}

/**
 * Error de persistencia. Acepta dos formas de invocación:
 * - new OrderPersistenceError(mensaje, contexto | causa, causa?)
 * - new OrderPersistenceError(contexto) con message opcional dentro del contexto.
 */
export class OrderPersistenceError extends OrderError {
  readonly code = 'ORDER_PERSISTENCE_ERROR' as const;
  readonly orderId?: string;
  readonly operation?: string;
  readonly originalCause?: unknown;

  constructor(
    messageOrContext?: string | OrderPersistenceContext,
    contextOrCause?: unknown,
    explicitCause?: unknown,
  ) {
    const context =
      typeof messageOrContext === 'string'
        ? normalizePersistenceContext(contextOrCause, explicitCause)
        : normalizePersistenceContext(messageOrContext, explicitCause ?? contextOrCause);
    const message =
      typeof messageOrContext === 'string'
        ? messageOrContext
        : (context.message ?? DEFAULT_PERSISTENCE_MESSAGE);
    const details = [
      ...(context.operation !== undefined ? [`operation: ${context.operation}`] : []),
      ...(context.orderId !== undefined ? [`orderId: ${context.orderId}`] : []),
      ...(context.details ?? []),
    ];
    super(message, details, context.cause);
    this.orderId = context.orderId;
    this.operation = context.operation;
    this.originalCause = context.cause;
  }
}

export {
  OrderError as OrderDomainError,
  OrderValidationError as InvalidOrderError,
  OrderNotFoundError as OrderNotFound,
  OrderVersionConflictError as OptimisticLockError,
  OrderPersistenceError as PersistenceError,
};