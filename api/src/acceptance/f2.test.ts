import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { CreateOrderService } from '../application/orders/create-order.service';
import { CreateOrderInput } from '../application/orders/order-inputs';
import { Order } from '../domain/orders/order.model';
import { OrderError as OrderPersistenceError, OrderValidationError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { DynamoOrderStore } from '../infrastructure/dynamodb/dynamo-order.store';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    orderId: 'order-1',
    customerId: 'customer-1',
    customerName: 'Ada Lovelace',
    status: 'PENDING',
    currency: 'USD',
    lines: [
      {
        productId: 'product-1',
        description: 'Teclado mecánico',
        quantity: 2,
        unitPrice: 25,
        lineTotal: 50,
      },
    ],
    totalAmount: 50,
    version: 1,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function buildStoreDouble(): jest.Mocked<OrderStorePort> {
  return {
    create: jest.fn().mockResolvedValue(undefined),
    findAll: jest.fn().mockResolvedValue([]),
    findById: jest.fn().mockResolvedValue(null),
    update: jest.fn().mockResolvedValue(undefined),
    delete: jest.fn().mockResolvedValue(undefined),
  };
}

describe('DynamoOrderStore', () => {
  it('Persiste una orden nueva con escritura condicionada', async () => {
    const send = jest.fn().mockResolvedValue({});
    const client = { send } as unknown as DynamoDBDocumentClient;
    const store = new DynamoOrderStore(client, 'OrdersTable');
    const order = buildOrder();

    await store.put(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0];
    expect(command.input.TableName).toBe('OrdersTable');
    expect(command.input.Item).toMatchObject({
      pk: 'ORDER#order-1',
      sk: 'METADATA',
      orderId: 'order-1',
      version: 1,
    });
    expect(command.input.ConditionExpression).toContain('attribute_not_exists(pk)');
  });

  it('Traduce un fallo del SDK al persistir', async () => {
    const sdkError = new Error('DynamoDB service unavailable');
    const send = jest.fn().mockRejectedValue(sdkError);
    const client = { send } as unknown as DynamoDBDocumentClient;
    const store = new DynamoOrderStore(client, 'OrdersTable');

    let thrown: unknown;
    try {
      await store.put(buildOrder());
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(OrderPersistenceError);
    expect(thrown).not.toBe(sdkError);
  });
});

describe('CreateOrderService', () => {
  it('Crea una orden válida', async () => {
    const store = buildStoreDouble();
    const service = new CreateOrderService(
      store,
      () => 'order-fixed',
      () => new Date('2024-02-01T10:00:00.000Z'),
    );
    const input = {
      customerId: ' customer-1 ',
      customerName: ' Ada Lovelace ',
      currency: 'usd',
      lines: [
        { productId: 'product-1', description: 'Teclado', quantity: 2, unitPrice: 10.555 },
      ],
    } as CreateOrderInput;

    const order = await service.execute(input);

    expect(store.create).toHaveBeenCalledTimes(1);
    expect(store.create).toHaveBeenCalledWith(order);
    expect(order).toMatchObject({
      orderId: 'order-fixed',
      customerId: 'customer-1',
      customerName: 'Ada Lovelace',
      currency: 'USD',
      status: 'PENDING',
      version: 1,
      createdAt: '2024-02-01T10:00:00.000Z',
      updatedAt: '2024-02-01T10:00:00.000Z',
    });
    expect(order.lines[0]).toMatchObject({ quantity: 2, lineTotal: 21.11 });
    expect(order.totalAmount).toBe(21.11);
  });

  it.each([
    ['sin líneas', { customerId: 'c1', customerName: 'Ada', currency: 'USD', lines: [] }],
    [
      'con cantidad no positiva',
      {
        customerId: 'c1',
        customerName: 'Ada',
        currency: 'USD',
        lines: [{ productId: 'p1', description: 'Producto', quantity: 0, unitPrice: 10 }],
      },
    ],
  ])('Rechaza una orden inválida sin persistir: %s', async (_case, rawInput) => {
    const store = buildStoreDouble();
    const service = new CreateOrderService(store);

    await expect(service.execute(rawInput as CreateOrderInput)).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(store.create).not.toHaveBeenCalled();
  });
});