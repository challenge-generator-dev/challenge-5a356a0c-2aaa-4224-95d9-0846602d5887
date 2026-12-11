// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order, OrderLine } from '../../domain/orders/order.model';
import {
  OrderConflictError,
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';
import { UpdateOrderInput } from './order-inputs';

interface UpdateOrderPayload {
  customerName?: unknown;
  status?: unknown;
  currency?: unknown;
  lines?: unknown;
}

interface ValidatedLine {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Caso de uso de actualización de órdenes.
 *
 * Aplica las reglas de negocio antes de tocar la persistencia: valida los
 * campos modificables, comprueba que la transición de estado sea legal y
 * delega en el puerto una escritura condicionada a la versión esperada.
 */
export class UpdateOrderService {
  private static readonly ALLOWED_TRANSITIONS: Readonly<
    Record<string, readonly string[]>
  > = {
    PENDING: ['CONFIRMED', 'CANCELLED'],
    CONFIRMED: ['SHIPPED', 'CANCELLED'],
    SHIPPED: ['DELIVERED'],
    DELIVERED: [],
    CANCELLED: [],
  };

  private readonly now: () => Date;

  constructor(
    private readonly orderStore: OrderStorePort,
    now?: () => Date,
  ) {
    this.now = now ?? (() => new Date());
  }

  async execute(
    orderId: string,
    input: UpdateOrderInput,
    expectedVersion: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private requiredText(
    value: unknown,
    fieldName: string,
    issues: string[],
  ): string {
    throw new Error('TODO(reto): requiredText');
  }

  private normalizeLines(rawLines: unknown, issues: string[]): ValidatedLine[] {
    throw new Error('TODO(reto): normalizeLines');
  }

  private assertTransitionAllowed(
    currentStatusValue: unknown,
    nextStatus: string,
  ): void {
    throw new Error('TODO(reto): assertTransitionAllowed');
  }
}