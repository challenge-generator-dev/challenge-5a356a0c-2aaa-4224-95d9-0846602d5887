import { Order } from '../domain/orders/order.model';
import { OrderNotFoundError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { DeleteOrderService } from '../application/orders/delete-order.service';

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

describe('DeleteOrderService', () => {
  it('Elimina una orden existente', async () => {
    const findById = jest.fn().mockResolvedValue(buildOrder());
    const deleteOrder = jest.fn().mockResolvedValue(undefined);
    const service = new DeleteOrderService(
      buildStore({ findById, delete: deleteOrder }),
    );

    await expect(service.execute('order-1')).resolves.toBeUndefined();
    expect(findById).toHaveBeenCalledWith('order-1');
    expect(deleteOrder).toHaveBeenCalledTimes(1);
    expect(deleteOrder).toHaveBeenCalledWith('order-1');
  });

  it('No elimina una orden inexistente', async () => {
    const findById = jest.fn().mockResolvedValue(null);
    const deleteOrder = jest.fn().mockResolvedValue(undefined);
    const service = new DeleteOrderService(
      buildStore({ findById, delete: deleteOrder }),
    );

    await expect(service.execute('missing')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(deleteOrder).not.toHaveBeenCalled();
  });
});