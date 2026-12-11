// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { createContext } from 'react';
import type { Order } from '../../domain/orders';
import {
  OrdersApiContext,
  OrdersApiProvider,
  useOrdersApi,
} from './CreateOrderForm';

export { OrdersApiContext, OrdersApiProvider, useOrdersApi };
export const EditOrderApiContext = OrdersApiContext;
export const EditOrderApiProvider = OrdersApiProvider;

export interface EditOrderEvents {
  onUpdated?: (order: Order) => void;
  onOrderUpdated?: (order: Order) => void;
}

export const EditOrderEventsContext = createContext<EditOrderEvents>({});

export function EditOrderForm(props: { orderId: string }): JSX.Element {
  throw new Error('TODO(reto): EditOrderForm');
}