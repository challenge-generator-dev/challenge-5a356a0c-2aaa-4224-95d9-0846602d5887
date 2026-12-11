import type { ComponentType } from 'react';
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import type { OrdersApiPort } from '../application/orders-api.port';
import type {
  CreateOrderRequest,
  ErrorResponse,
  HealthResponse,
  Order,
  UpdateOrderRequest,
} from '../domain/orders';
import { OrdersApiProvider } from '../features/orders/CreateOrderForm';
import { OrdersPage } from '../features/orders/OrdersPage';
import {
  resolveApiUrl,
  runtimeConfig,
} from '../infrastructure/runtime-config';

class OrdersHttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: string[];

  constructor(status: number, payload: ErrorResponse) {
    super(payload.message);
    this.name = 'OrdersHttpError';
    this.status = status;
    this.code = payload.code;
    this.details = payload.details;
  }
}

function isErrorResponse(value: unknown): value is ErrorResponse {
  if (typeof value !== 'object' || value === null) {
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

function toErrorPayload(value: unknown, status: number): ErrorResponse {
  if (isErrorResponse(value)) {
    return value;
  }

  return {
    code: `HTTP_${status}`,
    message: `El servicio de órdenes respondió con estado ${status}.`,
    details: [],
  };
}

async function requestJson<T>(
  baseUrl: string,
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  if (init.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;

  try {
    response = await fetch(resolveApiUrl(path, baseUrl), {
      ...init,
      headers,
    });
  } catch {
    throw new OrdersHttpError(0, {
      code: 'NETWORK_ERROR',
      message: 'No fue posible comunicarse con el servicio de órdenes.',
      details: [],
    });
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const responseText = await response.text();
  let payload: unknown;

  if (responseText.trim().length > 0) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      payload = undefined;
    }
  }

  if (!response.ok) {
    throw new OrdersHttpError(
      response.status,
      toErrorPayload(payload, response.status),
    );
  }

  return payload as T;
}

/**
 * Adaptador HTTP del puerto de órdenes. Es el único punto de esta capa que
 * conoce las rutas remotas; los componentes trabajan exclusivamente con
 * OrdersApiPort y nunca con credenciales ni SDK de infraestructura.
 */
export function createOrdersHttpAdapter(
  baseUrl: string = runtimeConfig.apiBaseUrl,
): OrdersApiPort {
  function request<T>(path: string, init?: RequestInit): Promise<T> {
    return requestJson<T>(baseUrl, path, init);
  }

  return {
    createOrder(payload: CreateOrderRequest): Promise<Order> {
      return request<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },

    listOrders(): Promise<Order[]> {
      return request<Order[]>('/orders', { method: 'GET' });
    },

    getOrder(orderId: string): Promise<Order> {
      return request<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'GET',
      });
    },

    updateOrder(
      orderId: string,
      payload: UpdateOrderRequest,
    ): Promise<Order> {
      return request<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    },

    deleteOrder(orderId: string): Promise<void> {
      return request<void>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'DELETE',
      });
    },

    health(): Promise<HealthResponse> {
      return request<HealthResponse>('/health', { method: 'GET' });
    },
  };
}

const ordersApi = createOrdersHttpAdapter();

export function App() {
  return (
    <BrowserRouter>
      <OrdersApiProvider api={ordersApi}>
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#f5f7fb',
            color: '#1c2738',
            fontFamily:
              'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          }}
        >
          <header
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              padding: '1.25rem 2rem',
              backgroundColor: '#ffffff',
              borderBottom: '1px solid #d9dee7',
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  color: '#52627a',
                  fontSize: '0.875rem',
                }}
              >
                Gestión comercial
              </p>
              <h1 style={{ margin: '0.25rem 0 0', fontSize: '1.5rem' }}>
                Órdenes
              </h1>
            </div>

            <nav aria-label="Navegación principal">
              <NavLink
                to="/orders"
                style={({ isActive }) => ({
                  display: 'inline-block',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '0.375rem',
                  color: isActive ? '#173f73' : '#45536a',
                  backgroundColor: isActive ? '#e8f0fb' : 'transparent',
                  fontWeight: isActive ? 700 : 500,
                  textDecoration: 'none',
                })}
              >
                Listado de órdenes
              </NavLink>
            </nav>
          </header>

          <main
            style={{
              width: '100%',
              maxWidth: '1120px',
              margin: '0 auto',
              padding: '2rem 1.25rem',
              boxSizing: 'border-box',
            }}
          >
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/orders" replace />}
              />
              <Route path="/orders" element={<OrdersPage />} />
              <Route
                path="*"
                element={<Navigate to="/orders" replace />}
              />
            </Routes>
          </main>
        </div>
      </OrdersApiProvider>
    </BrowserRouter>
  );
}

export default App;