import { OrderValidationError } from './order.errors';

export const OrderStatus = {
  CREATED: 'CREATED',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
} as const;

export type KnownOrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export type OrderStatus = KnownOrderStatus | (string & Record<never, never>);

export const ORDER_STATUSES: readonly KnownOrderStatus[] = Object.values(OrderStatus);

export interface OrderLine {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  orderId: string;
  customerId: string;
  customerName: string;
  status: OrderStatus;
  currency: string;
  lines: OrderLine[];
  totalAmount: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderLineDraft {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface NewOrderData {
  orderId: string;
  customerId: string;
  customerName: string;
  currency: string;
  lines: readonly OrderLineDraft[];
  status?: OrderStatus;
  createdAt?: string;
}

export interface OrderChanges {
  customerName: string;
  status: OrderStatus;
  currency: string;
  lines: readonly OrderLineDraft[];
}

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) {
    throw new OrderValidationError('Los importes de la orden deben ser números finitos.');
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateLineTotal(quantity: number, unitPrice: number): number {
  if (!Number.isFinite(quantity) || quantity <= 0) {
    throw new OrderValidationError('La cantidad de cada línea debe ser mayor que cero.');
  }
  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    throw new OrderValidationError('El precio unitario no puede ser negativo.');
  }
  return roundMoney(quantity * unitPrice);
}

export function calculateOrderTotal(lines: readonly OrderLine[]): number {
  return roundMoney(lines.reduce((total, line) => total + line.lineTotal, 0));
}

export function buildOrderLine(draft: OrderLineDraft): OrderLine {
  return {
    productId: draft.productId.trim(),
    description: draft.description.trim(),
    quantity: draft.quantity,
    unitPrice: roundMoney(draft.unitPrice),
    lineTotal: calculateLineTotal(draft.quantity, draft.unitPrice),
  };
}

export function buildOrderLines(drafts: readonly OrderLineDraft[]): OrderLine[] {
  return drafts.map((draft) => buildOrderLine(draft));
}

export function isOrderStatus(value: string): value is KnownOrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function collectOrderIssues(order: Order): string[] {
  const issues: string[] = [];

  if (!order.orderId?.trim()) issues.push('orderId es obligatorio.');
  if (!order.customerId?.trim()) issues.push('customerId es obligatorio.');
  if (!order.customerName?.trim()) issues.push('customerName es obligatorio.');
  if (!order.currency?.trim()) issues.push('currency es obligatorio.');
  if (!order.status?.trim()) issues.push('status es obligatorio.');
  if (!Number.isInteger(order.version) || order.version < 1) {
    issues.push('version debe ser un entero mayor o igual que uno.');
  }
  if (!Array.isArray(order.lines) || order.lines.length === 0) {
    issues.push('La orden debe contener al menos una línea.');
  }

  order.lines?.forEach((line, index) => {
    if (!line.productId?.trim()) issues.push(`lines[${index}].productId es obligatorio.`);
    if (!line.description?.trim()) issues.push(`lines[${index}].description es obligatorio.`);
    if (!Number.isFinite(line.quantity) || line.quantity <= 0) {
      issues.push(`lines[${index}].quantity debe ser mayor que cero.`);
    }
    if (!Number.isFinite(line.unitPrice) || line.unitPrice < 0) {
      issues.push(`lines[${index}].unitPrice no puede ser negativo.`);
    }
  });

  return issues;
}

export function assertValidOrder(order: Order): void {
  const issues = collectOrderIssues(order);
  if (issues.length > 0) {
    throw new OrderValidationError(issues);
  }
}

export function createOrder(data: NewOrderData): Order {
  const timestamp = data.createdAt ?? new Date().toISOString();
  const lines = buildOrderLines(data.lines);
  const order: Order = {
    orderId: data.orderId,
    customerId: data.customerId,
    customerName: data.customerName.trim(),
    status: data.status ?? OrderStatus.PENDING,
    currency: data.currency.trim().toUpperCase(),
    lines,
    totalAmount: calculateOrderTotal(lines),
    version: 1,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  assertValidOrder(order);
  return order;
}

export function applyOrderChanges(
  current: Order,
  changes: OrderChanges,
  updatedAt: string = new Date().toISOString(),
): Order {
  const lines = buildOrderLines(changes.lines);
  const updated: Order = {
    ...current,
    customerName: changes.customerName.trim(),
    status: changes.status,
    currency: changes.currency.trim().toUpperCase(),
    lines,
    totalAmount: calculateOrderTotal(lines),
    version: current.version + 1,
    updatedAt,
  };

  assertValidOrder(updated);
  return updated;
}