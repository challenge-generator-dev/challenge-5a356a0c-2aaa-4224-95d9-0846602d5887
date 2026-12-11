import { Order } from '../domain/orders/order.model';
import { OrderNotFoundError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { ListOrdersService } from '../application/orders/list-orders.service';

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

describe('ListOrdersService', () => {
  it('Lista las órdenes persistidas', async () => {
    const older = buildOrder({
      orderId: 'order-old',
      createdAt: '2026-01-01T10:00:00.000Z',
    });
    const newer = buildOrder({
      orderId: 'order-new',
      createdAt: '2026-02-01T10:00:00.000Z',
    });
    const findAll = jest.fn().mockResolvedValue([older, newer]);
    const service = new ListOrdersService(buildStore({ findAll }));

    await expect(service.execute()).resolves.toEqual([newer, older]);
    expect(findAll).toHaveBeenCalledTimes(1);

    const emptyService = new ListOrdersService(
      buildStore({ findAll: jest.fn().mockResolvedValue([]) }),
    );

    await expect(emptyService.execute()).resolves.toEqual([]);
  });

  it('Informa una orden inexistente', async () => {
    const existing = buildOrder({ orderId: 'order-1' });
    const findById = jest
      .fn()
      .mockResolvedValueOnce(existing)
      .mockResolvedValueOnce(null);
    const service = new ListOrdersService(buildStore({ findById }));

    await expect(service.getById('order-1')).resolves.toEqual(existing);
    await expect(service.getById('missing')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(findById).toHaveBeenNthCalledWith(2, 'missing');
  });
});