import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { CreateOrderService } from '../application/orders/create-order.service';
import { DeleteOrderService } from '../application/orders/delete-order.service';
import { ListOrdersService } from '../application/orders/list-orders.service';
import { UpdateOrderService } from '../application/orders/update-order.service';
import { loadDynamoDbConfig } from '../config/dynamodb.config';
import type { DynamoDbConfig } from '../config/dynamodb.config';
import type { OrderStorePort } from '../domain/orders/order-store.port';
import { DynamoOrderStore } from '../infrastructure/dynamodb/dynamo-order.store';
import type { DocumentClientLike } from '../infrastructure/dynamodb/dynamo-order.store';
import { DynamoDbClientProvider } from '../infrastructure/dynamodb/dynamodb-client.provider';
import { HealthController } from '../interfaces/http/health.controller';
import { OrderExceptionFilter } from '../interfaces/http/order-exception.filter';
import { OrdersController } from '../interfaces/http/orders.controller';

export const DYNAMODB_CONFIG = Symbol('DYNAMODB_CONFIG');
export const ORDER_STORE = Symbol('ORDER_STORE');

@Module({
  controllers: [HealthController, OrdersController],
  providers: [
    {
      provide: DYNAMODB_CONFIG,
      useFactory: (): DynamoDbConfig => loadDynamoDbConfig(process.env),
    },
    {
      provide: DynamoDbClientProvider,
      useFactory: (config: DynamoDbConfig): DynamoDbClientProvider =>
        new DynamoDbClientProvider(config),
      inject: [DYNAMODB_CONFIG],
    },
    {
      provide: DynamoOrderStore,
      useFactory: (
        clientProvider: DynamoDbClientProvider,
        config: DynamoDbConfig,
      ): DynamoOrderStore => {
        // Se difiere la creación del cliente AWS hasta el primer comando: el
        // arranque HTTP no necesita credenciales ni conectividad con DynamoDB.
        const lazyDocumentClient: DocumentClientLike = {
          send: (command: unknown): Promise<unknown> =>
            clientProvider.create().send(command as never),
        };
        return new DynamoOrderStore(lazyDocumentClient, config.tableName);
      },
      inject: [DynamoDbClientProvider, DYNAMODB_CONFIG],
    },
    {
      provide: ORDER_STORE,
      useExisting: DynamoOrderStore,
    },
    {
      provide: CreateOrderService,
      useFactory: (orderStore: OrderStorePort): CreateOrderService =>
        new CreateOrderService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: ListOrdersService,
      useFactory: (orderStore: OrderStorePort): ListOrdersService =>
        new ListOrdersService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: UpdateOrderService,
      useFactory: (orderStore: OrderStorePort): UpdateOrderService =>
        new UpdateOrderService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: DeleteOrderService,
      useFactory: (orderStore: OrderStorePort): DeleteOrderService =>
        new DeleteOrderService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: APP_FILTER,
      useClass: OrderExceptionFilter,
    },
  ],
  exports: [
    DYNAMODB_CONFIG,
    DynamoDbClientProvider,
    DynamoOrderStore,
    ORDER_STORE,
    CreateOrderService,
    ListOrdersService,
    UpdateOrderService,
    DeleteOrderService,
  ],
})
export class OrdersModule {}