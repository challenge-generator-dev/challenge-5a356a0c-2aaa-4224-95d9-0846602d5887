import { Order } from '../domain/orders/order.model';
import { OrderValidationError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { UpdateOrderInput } from '../application/orders/order-inputs';
import { UpdateOrderService } from '../application/orders/update-order.service';

const NOW = new Date('2026-03-01T12:00:00.000Z');

const buildOrder = (overrides: Partial<Order> = {}): Order => ({
  orderId: 'order-1',
  customerId: 'customer-1',
  customerName: 'Cliente de Prueba',
  status: 'PENDING',
  currency: 'USD',
  lines: [
    {
      productId: 'product-1',
      description: 'Teclado',
      quantity: 1,
      unitPrice: 25,
      lineTotal: 25,
    },
  ],
  totalAmount: 25,
  version: 1,
  createdAt: '2026-01-01T10:00:00.000Z',
  updatedAt: '2026-01-01T10:00:00.000Z',
  ...overrides,
});

const buildStore = (overrides: Partial<OrderStorePort>): OrderStorePort => ({
  create: jest.fn().mockResolvedValue(undefined),
  findAll: jest.fn().mockResolvedValue([]),
  findById: jest.fn().mockResolvedValue(null),
  update: jest.fn().mockResolvedValue(undefined),
  delete: jest.fn().mockResolvedValue(undefined),
  ...overrides,
});

describe('UpdateOrderService', () => {
  it('Actualiza una orden existente con versión válida', async () => {
    const existing = buildOrder({ status: 'PENDING', version: 1 });
    const findById = jest.fn().mockResolvedValue(existing);
    const update = jest.fn().mockResolvedValue(undefined);
    const service = new UpdateOrderService(
      buildStore({ findById, update }),
      () => NOW,
    );
    const input = {
      customerName: 'Cliente Actualizado',
      status: 'CONFIRMED',
      currency: 'USD',
      lines: [
        {
          productId: 'product-1',
          description: 'Mouse',
          quantity: 2,
          unitPrice: 15.5,
        },
      ],
    } as unknown as UpdateOrderInput;

    const result = await service.execute('order-1', input, 1);

    expect(update).toHaveBeenCalledTimes(1);

    const [persisted, expectedVersion] = update.mock.calls[0] as [Order, number];

    expect(expectedVersion).toBe(1);
    expect(persisted).toMatchObject({
      orderId: 'order-1',
      customerId: 'customer-1',
      customerName: 'Cliente Actualizado',
      status: 'CONFIRMED',
      currency: 'USD',
      version: 2,
      totalAmount: 31,
      createdAt: existing.createdAt,
      updatedAt: NOW.toISOString(),
    });
    expect(persisted.lines).toEqual([
      {
        productId: 'product-1',
        description: 'Mouse',
        quantity: 2,
        unitPrice: 15.5,
        lineTotal: 31,
      },
    ]);
    expect(result).toEqual(persisted);
  });

  it('Rechaza una transición inválida sin escribir', async () => {
    const existing = buildOrder({ status: 'DELIVERED', version: 3 });
    const findById = jest.fn().mockResolvedValue(existing);
    const update = jest.fn().mockResolvedValue(undefined);
    const service = new UpdateOrderService(
      buildStore({ findById, update }),
      () => NOW,
    );
    const input = {
      customerName: 'Cliente de Prueba',
      status: 'PENDING',
      currency: 'USD',
      lines: [
        {
          productId: 'product-1',
          description: 'Teclado',
          quantity: 1,
          unitPrice: 25,
        },
      ],
    } as unknown as UpdateOrderInput;

    await expect(
      service.execute('order-1', input, 3),
    ).rejects.toBeInstanceOf(OrderValidationError);
    expect(update).not.toHaveBeenCalled();
  });
});