import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import { DynamoDbConfig } from '../../config/dynamodb.config';
import { Order, OrderLine } from '../../domain/orders/order.model';
import {
  OrderAlreadyExistsError,
  OrderNotFoundError,
  OrderPersistenceError,
  OrderVersionConflictError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';

/** Superficie mínima del DocumentClient usada por el adaptador; facilita dobles en pruebas. */
export interface DocumentClientLike {
  send(command: unknown): Promise<any>;
}

const ORDER_KEY_PREFIX = 'ORDER#';
const METADATA_SORT_KEY = 'METADATA';
const ORDER_INDEX_NAME = 'gsi1';
const ORDER_INDEX_PARTITION = 'ORDER';

function isConditionalCheckFailed(error: unknown): boolean {
  if (error instanceof ConditionalCheckFailedException) {
    return true;
  }
  const candidate = error as { name?: string; __type?: string } | null;
  const typeName = candidate?.name ?? candidate?.__type ?? '';
  return typeName.includes('ConditionalCheckFailed');
}

function buildPersistenceError(
  operation: string,
  orderId: string | undefined,
  cause: unknown,
): OrderPersistenceError {
  const reason = cause instanceof Error ? cause.message : String(cause);
  return new OrderPersistenceError({
    orderId,
    operation,
    cause,
    details: [`No fue posible completar la operación ${operation} en DynamoDB: ${reason}`],
  });
}

function toOrderLine(raw: Record<string, unknown>): OrderLine {
  const quantity = Number(raw.quantity ?? 0);
  const unitPrice = Number(raw.unitPrice ?? 0);
  const storedTotal = raw.lineTotal;
  return {
    productId: String(raw.productId ?? ''),
    description: String(raw.description ?? ''),
    quantity,
    unitPrice,
    lineTotal: storedTotal === undefined ? 0 : Number(storedTotal),
  };
}

/**
 * Adaptador DynamoDB del puerto de órdenes. Usa DocumentClient, condiciones de
 * escritura y traduce los fallos del SDK a errores del dominio.
 */
export class DynamoOrderStore implements OrderStorePort {
  private readonly documentClient: DocumentClientLike;
  private readonly tableName: string;

  constructor(
    documentClient: DocumentClientLike | DynamoDBDocumentClient,
    tableNameOrConfig: string | Pick<DynamoDbConfig, 'tableName'>,
  ) {
    this.documentClient = documentClient as DocumentClientLike;
    const configuredName =
      typeof tableNameOrConfig === 'string'
        ? tableNameOrConfig
        : tableNameOrConfig?.tableName;
    if (!configuredName || !configuredName.trim()) {
      throw new Error('El nombre de la tabla de órdenes es obligatorio para el adaptador.');
    }
    this.tableName = configuredName.trim();
  }

  async create(order: Order): Promise<void> {
    await this.put(order);
  }

  async findAll(): Promise<Order[]> {
    return this.query();
  }

  async findById(orderId: string): Promise<Order | null> {
    return this.get(orderId);
  }

  async put(order: Order): Promise<void> {
    try {
      await this.documentClient.send(
        new PutCommand({
          TableName: this.tableName,
          Item: this.toItem(order),
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderAlreadyExistsError(order.orderId);
      }
      throw buildPersistenceError('put', order.orderId, error);
    }
  }

  async get(orderId: string): Promise<Order | null> {
    try {
      const result = await this.documentClient.send(
        new GetCommand({
          TableName: this.tableName,
          Key: { pk: this.partitionKey(orderId), sk: METADATA_SORT_KEY },
          ConsistentRead: true,
        }),
      );
      if (!result?.Item) {
        return null;
      }
      return this.toOrder(result.Item as Record<string, unknown>);
    } catch (error) {
      throw buildPersistenceError('get', orderId, error);
    }
  }

  async query(): Promise<Order[]> {
    try {
      const result = await this.documentClient.send(
        new QueryCommand({
          TableName: this.tableName,
          IndexName: ORDER_INDEX_NAME,
          KeyConditionExpression: 'gsi1pk = :partition',
          ExpressionAttributeValues: { ':partition': ORDER_INDEX_PARTITION },
          ScanIndexForward: false,
        }),
      );
      const items = Array.isArray(result?.Items) ? result.Items : [];
      return items.map((item: Record<string, unknown>) => this.toOrder(item));
    } catch (error) {
      throw buildPersistenceError('query', undefined, error);
    }
  }

  async update(order: Order, expectedVersion: number): Promise<void> {
    try {
      await this.documentClient.send(
        new PutCommand({
          TableName: this.tableName,
          Item: this.toItem(order),
          ConditionExpression: 'attribute_exists(pk) AND #version = :expectedVersion',
          ExpressionAttributeNames: { '#version': 'version' },
          ExpressionAttributeValues: { ':expectedVersion': expectedVersion },
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        const current = await this.get(order.orderId);
        if (!current) {
          throw new OrderNotFoundError(order.orderId);
        }
        throw new OrderVersionConflictError(
          order.orderId,
          expectedVersion,
          current.version,
        );
      }
      throw buildPersistenceError('update', order.orderId, error);
    }
  }

  async delete(orderId: string): Promise<void> {
    try {
      await this.documentClient.send(
        new DeleteCommand({
          TableName: this.tableName,
          Key: { pk: this.partitionKey(orderId), sk: METADATA_SORT_KEY },
          ConditionExpression: 'attribute_exists(pk)',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFoundError(orderId);
      }
      throw buildPersistenceError('delete', orderId, error);
    }
  }

  private partitionKey(orderId: string): string {
    return `${ORDER_KEY_PREFIX}${orderId}`;
  }

  private toItem(order: Order): Record<string, unknown> {
    return {
      pk: this.partitionKey(order.orderId),
      sk: METADATA_SORT_KEY,
      gsi1pk: ORDER_INDEX_PARTITION,
      gsi1sk: `${order.createdAt}#${order.orderId}`,
      entityType: 'ORDER',
      orderId: order.orderId,
      customerId: order.customerId,
      customerName: order.customerName,
      status: order.status,
      currency: order.currency,
      lines: order.lines.map((line) => ({
        productId: line.productId,
        description: line.description,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        lineTotal: line.lineTotal,
      })),
      totalAmount: order.totalAmount,
      version: order.version,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  private toOrder(item: Record<string, unknown>): Order {
    const rawLines = Array.isArray(item.lines) ? item.lines : [];
    return {
      orderId: String(item.orderId ?? ''),
      customerId: String(item.customerId ?? ''),
      customerName: String(item.customerName ?? ''),
      status: String(item.status ?? 'PENDING'),
      currency: String(item.currency ?? ''),
      lines: rawLines.map((line) => toOrderLine(line as Record<string, unknown>)),
      totalAmount: Number(item.totalAmount ?? 0),
      version: Number(item.version ?? 0),
      createdAt: String(item.createdAt ?? ''),
      updatedAt: String(item.updatedAt ?? ''),
    };
  }
}