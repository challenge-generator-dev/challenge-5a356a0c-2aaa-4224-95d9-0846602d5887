import { OrderLineDraft, OrderStatus, isOrderStatus } from '../../domain/orders/order.model';

// Entradas de los casos de uso de órdenes. La normalización ocurre aquí, antes de llegar al dominio.

export interface OrderLineInput extends OrderLineDraft {}

export interface CreateOrderInput {
  customerId: string;
  customerName: string;
  currency: string;
  lines: OrderLineInput[];
}

export interface UpdateOrderInput {
  customerName: string;
  status: OrderStatus;
  currency: string;
  lines: OrderLineInput[];
  version: number;
}

export type CreateOrderCommand = CreateOrderInput;
export type UpdateOrderCommand = UpdateOrderInput;
export type OrderLineCommand = OrderLineInput;

export function normalizeCurrency(currency: string): string {
  return currency.trim().toUpperCase();
}

export function normalizeOrderLineInput(line: OrderLineInput): OrderLineInput {
  return {
    productId: line.productId.trim(),
    description: line.description.trim(),
    quantity: line.quantity,
    unitPrice: line.unitPrice,
  };
}

export function normalizeCreateOrderInput(input: CreateOrderInput): CreateOrderInput {
  return {
    customerId: input.customerId.trim(),
    customerName: input.customerName.trim(),
    currency: normalizeCurrency(input.currency),
    lines: input.lines.map((line) => normalizeOrderLineInput(line)),
  };
}

export function normalizeUpdateOrderInput(input: UpdateOrderInput): UpdateOrderInput {
  return {
    customerName: input.customerName.trim(),
    status: isOrderStatus(input.status) ? input.status : input.status.trim().toUpperCase(),
    currency: normalizeCurrency(input.currency),
    lines: input.lines.map((line) => normalizeOrderLineInput(line)),
    version: input.version,
  };
}

export function hasValidVersion(version: number): boolean {
  return Number.isInteger(version) && version >= 1;
}