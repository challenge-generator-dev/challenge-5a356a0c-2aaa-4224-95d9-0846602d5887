import type { Order } from './order.model';

export const ORDER_STORE_PORT = Symbol('ORDER_STORE_PORT');
export const ORDER_STORE = ORDER_STORE_PORT;
export const ORDER_STORE_TOKEN = ORDER_STORE_PORT;
export const ORDER_REPOSITORY_PORT = ORDER_STORE_PORT;

export type OrderId = string;
export type OrderVersion = number;

/**
 * Puerto de salida del agregado Order, definido por el dominio.
 * La infraestructura lo implementa; el dominio desconoce claves, índices,
 * expresiones de condición y cualquier tipo del SDK de DynamoDB.
 *
 * Contrato de escritura:
 * - create falla si la orden ya existe.
 * - update exige la versión esperada para detectar escrituras concurrentes.
 * - delete falla si la orden no existe.
 */
export interface OrderStorePort {
  create(order: Order): Promise<void>;
  findAll(): Promise<Order[]>;
  findById(orderId: OrderId): Promise<Order | null | undefined>;
  update(order: Order, expectedVersion: OrderVersion): Promise<void>;
  delete(orderId: OrderId): Promise<void>;
}

export type OrderStore = OrderStorePort;
export type OrderRepositoryPort = OrderStorePort;
export type OrderRepository = OrderStorePort;