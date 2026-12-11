// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';

/**
 * Caso de uso de eliminación de órdenes.
 *
 * La existencia se comprueba antes de solicitar el borrado para devolver un
 * 404 explícito; la condición definitiva la evalúa el adaptador de
 * persistencia, de modo que un fallo del SDK nunca se convierte en éxito.
 */
export class DeleteOrderService {
  constructor(private readonly orderStore: OrderStorePort) {}

  async execute(orderId: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }
}