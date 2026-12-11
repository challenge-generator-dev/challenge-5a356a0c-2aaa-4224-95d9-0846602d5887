// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import type { OrdersApiPort } from '../../application/orders-api.port';
import type { Order } from '../../domain/orders';
import {
  OrdersApiContext,
  OrdersApiProvider,
  getOrdersErrorMessage,
  useOrdersApi,
} from './CreateOrderForm';

export { OrdersApiContext, OrdersApiProvider, useOrdersApi };
export const DeleteOrderApiContext = OrdersApiContext;
export const DeleteOrderApiProvider = OrdersApiProvider;

export interface DeleteOrderEvents {
  onDeleted?: (order: Pick<Order, 'orderId'>) => void;
  onOrderDeleted?: (orderId: string) => void;
}

export const DeleteOrderEventsContext = createContext<DeleteOrderEvents>({});

interface Feedback {
  kind: 'success' | 'error';
  message: string;
}

export function DeleteOrderButton(props: { orderId: string }): JSX.Element {
  throw new Error('TODO(reto): DeleteOrderButton');
}