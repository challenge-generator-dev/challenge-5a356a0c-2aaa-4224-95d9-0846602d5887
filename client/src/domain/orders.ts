/**
 * Contratos compartidos por la interfaz de órdenes.
 *
 * Los nombres y tipos reproducen el contrato HTTP del backend para que los
 * formularios, los dobles de prueba y el adaptador trabajen sobre la misma
 * representación, sin transformar importes ni fechas en esta capa.
 */

/** Línea enviada al crear o actualizar una orden. */
export interface OrderLineRequest {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

/** Datos necesarios para registrar una orden y sus líneas. */
export interface CreateOrderRequest {
  customerId: string;
  customerName: string;
  currency: string;
  lines: OrderLineRequest[];
}

/**
 * Datos modificables de una orden.
 *
 * version contiene la revisión que el cliente leyó previamente. El backend la
 * utiliza para detectar escrituras concurrentes y responder con HTTP 409.
 */
export interface UpdateOrderRequest {
  customerName: string;
  status: string;
  currency: string;
  lines: OrderLineRequest[];
  version: number;
}

/** Entrada del formulario de creación; mismo contrato que la petición HTTP. */
export type CreateOrderInput = CreateOrderRequest;

/** Entrada del formulario de edición; mismo contrato que la petición HTTP. */
export type UpdateOrderInput = UpdateOrderRequest;

/** Línea persistida, incluyendo el total calculado por el servidor. */
export interface OrderLine extends OrderLineRequest {
  lineTotal: number;
}

/** Representación completa de una orden devuelta por el servicio. */
export interface Order {
  orderId: string;
  customerId: string;
  customerName: string;
  status: string;
  currency: string;
  lines: OrderLine[];
  totalAmount: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

/** Cuerpo de error homogéneo para las respuestas no exitosas de la API. */
export interface ErrorResponse {
  code: string;
  message: string;
  details: string[];
}

/** Respuesta del endpoint de salud del servicio. */
export interface HealthResponse {
  status: string;
  service: string;
}

/**
 * Comprueba si un valor desconocido tiene la forma de un error de la API.
 * Resulta útil en los límites de infraestructura, donde la respuesta procede
 * de JSON y todavía no está tipada por TypeScript.
 */
export function isErrorResponse(value: unknown): value is ErrorResponse {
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