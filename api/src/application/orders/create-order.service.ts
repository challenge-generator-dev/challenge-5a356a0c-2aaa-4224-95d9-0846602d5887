// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import { Order, OrderLine } from '../../domain/orders/order.model';
import { OrderStorePort } from '../../domain/orders/order-store.port';
import { CreateOrderInput } from './order-inputs';

export type OrderIdGenerator = () => string;
export type Clock = () => Date;

const INITIAL_STATUS = 'PENDING';
const INITIAL_VERSION = 1;
const MONEY_FACTOR = 100;

function normalize(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * MONEY_FACTOR) / MONEY_FACTOR;
}

function isValidAmount(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Caso de uso de creación: valida y normaliza la entrada, calcula importes,
 * asigna identidad/estado/versión iniciales y delega la escritura en el puerto.
 */
export class CreateOrderService {
  private readonly generateOrderId: OrderIdGenerator;
  private readonly now: Clock;

  constructor(
    private readonly orderStore: OrderStorePort,
    generateOrderId?: OrderIdGenerator,
    now?: Clock,
  ) {
    this.generateOrderId = generateOrderId ?? (() => randomUUID());
    this.now = now ?? (() => new Date());
  }

  async execute(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private buildLines(
    rawLines: CreateOrderInput['lines'] | undefined,
    issues: string[],
  ): OrderLine[] {
    throw new Error('TODO(reto): buildLines');
  }
}