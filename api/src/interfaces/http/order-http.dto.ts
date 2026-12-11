import { Type, Transform } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import type { OrderStatus } from '../../domain/orders/order.model';

/** Línea de orden recibida desde la interfaz. */
export class OrderLineRequest {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  productId: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(240)
  description: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity: number;

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false, maxDecimalPlaces: 2 })
  @Min(0)
  unitPrice: number;
}

/** Datos necesarios para crear una orden; el estado y la versión los asigna el servidor. */
export class CreateOrderRequest {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  customerId: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  customerName: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @IsString()
  @Matches(/^[A-Z]{3}$/, {
    message: 'currency debe ser un código ISO 4217 de tres letras.',
  })
  currency: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderLineRequest)
  lines: OrderLineRequest[];
}

/** Actualización completa de los campos modificables de una orden. */
export class UpdateOrderRequest {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  customerName: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  status: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @IsString()
  @Matches(/^[A-Z]{3}$/, {
    message: 'currency debe ser un código ISO 4217 de tres letras.',
  })
  currency: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderLineRequest)
  lines: OrderLineRequest[];

  @Type(() => Number)
  @IsInt()
  @Min(1)
  version: number;
}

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

export interface ErrorResponse {
  code: string;
  message: string;
  details: string[];
}

export interface HealthResponse {
  status: string;
  service: string;
}

// Alias de compatibilidad para la capa HTTP; las clases conservan su valor en runtime.
export {
  OrderLineRequest as OrderLineRequestDto,
  CreateOrderRequest as CreateOrderRequestDto,
  UpdateOrderRequest as UpdateOrderRequestDto,
  OrderLineRequest as OrderLineDto,
  CreateOrderRequest as CreateOrderDto,
  UpdateOrderRequest as UpdateOrderDto,
};

export type OrderLineResponse = OrderLine;
export type OrderResponse = Order;
export type OrderLineResponseDto = OrderLine;
export type OrderResponseDto = Order;
export type ErrorResponseDto = ErrorResponse;
export type HealthResponseDto = HealthResponse;