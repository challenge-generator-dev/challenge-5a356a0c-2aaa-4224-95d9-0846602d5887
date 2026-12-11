// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { OrdersApiPort } from '../../application/orders-api.port';
import type { Order } from '../../domain/orders';
import {
  CreateOrderEventsContext,
  CreateOrderForm,
  OrdersApiContext,
  OrdersApiProvider,
  getOrdersErrorMessage,
  useOrdersApi,
} from './CreateOrderForm';
import {
  EditOrderEventsContext,
  EditOrderForm,
} from './EditOrderForm';
import {
  DeleteOrderButton,
  DeleteOrderEventsContext,
} from './DeleteOrderButton';

export { OrdersApiContext, OrdersApiProvider, useOrdersApi };
export const OrdersPageApiContext = OrdersApiContext;
export const OrdersPageApiProvider = OrdersApiProvider;
export const useOrdersPageApi = useOrdersApi;

type LoadState = 'loading' | 'success' | 'error';

function formatOrderAmount(amount: number, currency: string): string {
  if (!Number.isFinite(amount)) {
    return `${currency} —`;
  }
  return `${currency} ${amount.toFixed(2)}`;
}

export function OrdersPage(): JSX.Element {
  throw new Error('TODO(reto): OrdersPage');
}