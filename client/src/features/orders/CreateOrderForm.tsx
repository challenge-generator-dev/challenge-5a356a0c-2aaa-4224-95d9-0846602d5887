// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  createContext,
  useContext,
  type ReactNode,
} from 'react';
import type { OrdersApiPort } from '../../application/orders-api.port';
import type {
  CreateOrderInput,
  HealthResponse,
  Order,
  UpdateOrderInput,
} from '../../domain/orders';

const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';

export const OrdersApiContext = createContext<OrdersApiPort | null>(null);

export interface OrdersApiProviderProps {
  api?: OrdersApiPort;
  port?: OrdersApiPort;
  value?: OrdersApiPort;
  children: ReactNode;
}

export function OrdersApiProvider({
  api,
  port,
  value,
  children,
}: OrdersApiProviderProps): JSX.Element {
  return (
    <OrdersApiContext.Provider value={api ?? port ?? value ?? null}>
      {children}
    </OrdersApiContext.Provider>
  );
}

export interface CreateOrderEvents {
  onCreated?: (order: Order) => void;
  onOrderCreated?: (order: Order) => void;
}

export const CreateOrderEventsContext = createContext<CreateOrderEvents>({});

class BrowserOrdersApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: string[];

  constructor(status: number, code: string, message: string, details: string[]) {
    super(message);
    this.name = 'BrowserOrdersApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

export function getOrdersErrorMessage(error: unknown): string {
  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  const record = asRecord(error);
  if (!record) {
    return 'Ocurrió un error inesperado.';
  }

  const response = asRecord(record.response);
  const responseData = response ? asRecord(response.data) : null;
  const directMessage = typeof record.message === 'string' ? record.message : '';
  const nestedMessage =
    responseData && typeof responseData.message === 'string'
      ? responseData.message
      : '';
  const message = directMessage.trim() || nestedMessage.trim();

  const rawDetails = Array.isArray(record.details)
    ? record.details
    : responseData && Array.isArray(responseData.details)
      ? responseData.details
      : [];
  const details = rawDetails.filter(
    (detail): detail is string => typeof detail === 'string' && detail.trim().length > 0,
  );

  if (message) {
    return details.length > 0 ? `${message} ${details.join(' ')}` : message;
  }

  return 'Ocurrió un error inesperado.';
}

function getErrorStatus(error: unknown): number | undefined {
  const record = asRecord(error);
  if (!record) {
    return undefined;
  }

  const directStatus = record.status ?? record.statusCode;
  if (typeof directStatus === 'number') {
    return directStatus;
  }

  const response = asRecord(record.response);
  if (response && typeof response.status === 'number') {
    return response.status;
  }

  return undefined;
}

export function isOrdersConflictError(error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status !== undefined) {
    return status === 409;
  }

  const record = asRecord(error);
  const code = record && typeof record.code === 'string' ? record.code : '';
  if (code === '409' || /conflict|conflicto/i.test(code)) {
    return true;
  }

  const message = getOrdersErrorMessage(error);
  return (
    /(^|\D)409(\D|$)/.test(message) ||
    /conflict|conflicto|concurrencia|version[^.]*(mismatch|no coincide|desactualizada)/i.test(
      message,
    )
  );
}

function resolveApiBaseUrl(): string {
  const configured = import.meta.env?.VITE_API_BASE_URL;
  const baseUrl =
    typeof configured === 'string' && configured.trim()
      ? configured.trim()
      : DEFAULT_API_BASE_URL;
  return baseUrl.replace(/\/+$/, '');
}

async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (init.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${resolveApiBaseUrl()}${path}`, {
    ...init,
    headers,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const errorPayload = asRecord(payload);
    const message =
      errorPayload && typeof errorPayload.message === 'string'
        ? errorPayload.message
        : `La solicitud falló con estado ${response.status}.`;
    const code =
      errorPayload && typeof errorPayload.code === 'string'
        ? errorPayload.code
        : `HTTP_${response.status}`;
    const details =
      errorPayload && Array.isArray(errorPayload.details)
        ? errorPayload.details.filter(
            (detail): detail is string => typeof detail === 'string',
          )
        : [];
    throw new BrowserOrdersApiError(response.status, code, message, details);
  }

  return payload as T;
}

export function createBrowserOrdersApi(): OrdersApiPort {
  return {
    createOrder(request: CreateOrderInput): Promise<Order> {
      return requestJson<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(request),
      });
    },
    listOrders(): Promise<Order[]> {
      return requestJson<Order[]>('/orders', { method: 'GET' });
    },
    getOrder(orderId: string): Promise<Order> {
      return requestJson<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'GET',
      });
    },
    updateOrder(orderId: string, request: UpdateOrderInput): Promise<Order> {
      return requestJson<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        body: JSON.stringify(request),
      });
    },
    async deleteOrder(orderId: string): Promise<void> {
      await requestJson<void>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'DELETE',
      });
    },
    health(): Promise<HealthResponse> {
      return requestJson<HealthResponse>('/health', { method: 'GET' });
    },
  };
}

const browserOrdersApi = createBrowserOrdersApi();

export function useOrdersApi(): OrdersApiPort {
  return useContext(OrdersApiContext) ?? browserOrdersApi;
}

export function CreateOrderForm(): JSX.Element {
  throw new Error('TODO(reto): CreateOrderForm');
}