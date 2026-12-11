// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../domain/orders/order.model';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';

/**
 * Casos de uso de lectura del agregado de órdenes.
 *
 * La colección se expone con un orden de presentación estable: primero las
 * órdenes más recientes y, para fechas iguales, orden alfabético por
 * identificador. Así la interfaz no depende del orden físico de DynamoDB.
 */
export class ListOrdersService {
  constructor(private readonly orderStore: OrderStorePort) {}

  async execute(): Promise<Order[]> {
    throw new Error('TODO(reto): execute');
  }

  async getById(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): getById');
  }
}