import type {
  CreateOrderRequest,
  HealthResponse,
  Order,
  UpdateOrderRequest,
} from '../domain/orders';

/**
 * Puerto de acceso a las operaciones de órdenes.
 *
 * Los componentes de presentación dependen de esta abstracción y no de fetch,
 * de una URL concreta ni de detalles de DynamoDB. Una implementación HTTP puede
 * utilizarse en ejecución y un doble en memoria puede sustituirla en pruebas.
 *
 * Todas las operaciones rechazan su promesa cuando la API no puede completar
 * la solicitud. La implementación debe conservar el estado HTTP y el cuerpo
 * ErrorResponse para que la interfaz distinga un conflicto 409 de validaciones,
 * recursos inexistentes o fallos del servicio.
 */
export interface OrdersApiPort {
  /**
   * Registra una orden con todas sus líneas.
   *
   * Resuelve con la orden creada, incluido su identificador, versión e
   * importes calculados. Puede fallar por datos inválidos (400), conflicto
   * (409) o un error del servicio (500).
   */
  createOrder(request: CreateOrderRequest): Promise<Order>;

  /**
   * Obtiene las órdenes disponibles.
   *
   * Devuelve un arreglo vacío cuando no existen registros; no convierte esa
   * situación en un error.
   */
  listOrders(): Promise<Order[]>;

  /**
   * Recupera una orden por su identificador.
   *
   * Rechaza la operación cuando el recurso no existe (404) o el servicio no
   * puede atender la consulta.
   */
  getOrder(orderId: string): Promise<Order>;

  /**
   * Reemplaza los datos modificables de una orden existente.
   *
   * request.version debe corresponder a la revisión que se está editando. Un
   * conflicto de versión (409) obliga a recargar antes de reintentar.
   */
  updateOrder(orderId: string, request: UpdateOrderRequest): Promise<Order>;

  /**
   * Elimina una orden por su identificador.
   *
   * La promesa se resuelve sin valor cuando el backend responde 204. La
   * interfaz debe tratar por separado los errores 404 y 409.
   */
  deleteOrder(orderId: string): Promise<void>;

  /**
   * Consulta la disponibilidad del servicio sin exigir credenciales.
   *
   * Resuelve con HealthResponse cuando responde correctamente y rechaza la
   * promesa si el endpoint informa que el servicio no está disponible.
   */
  health(): Promise<HealthResponse>;
}