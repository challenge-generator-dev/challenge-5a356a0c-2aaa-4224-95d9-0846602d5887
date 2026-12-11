import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateOrderService } from '../../application/orders/create-order.service';
import { DeleteOrderService } from '../../application/orders/delete-order.service';
import { ListOrdersService } from '../../application/orders/list-orders.service';
import { CreateOrderInput, UpdateOrderInput } from '../../application/orders/order-inputs';
import { UpdateOrderService } from '../../application/orders/update-order.service';
import { Order, OrderLineDraft } from '../../domain/orders/order.model';
import {
  CreateOrderRequestDto,
  OrderResponseDto,
  UpdateOrderRequestDto,
} from './order-http.dto';

interface OrderLinePayload {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

/**
 * Adaptador HTTP delgado: valida la entrada, delega en los casos de uso
 * y define los codigos de estado del contrato REST.
 */
@Controller('orders')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class OrdersController {
  constructor(
    private readonly createOrderService: CreateOrderService,
    private readonly listOrdersService: ListOrdersService,
    private readonly updateOrderService: UpdateOrderService,
    private readonly deleteOrderService: DeleteOrderService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() request: CreateOrderRequestDto): Promise<OrderResponseDto> {
    const input = {
      customerId: request.customerId,
      customerName: request.customerName,
      currency: request.currency,
      lines: toLineDrafts(request.lines),
    } as CreateOrderInput;

    const order = await this.createOrderService.execute(input);
    return toOrderResponse(order);
  }

  @Get()
  async findAll(): Promise<OrderResponseDto[]> {
    const orders = await this.listOrdersService.execute();
    return orders.map((order) => toOrderResponse(order));
  }

  @Get(':orderId')
  async findOne(@Param('orderId') orderId: string): Promise<OrderResponseDto> {
    const order = await this.listOrdersService.getById(orderId);
    return toOrderResponse(order);
  }

  @Put(':orderId')
  async update(
    @Param('orderId') orderId: string,
    @Body() request: UpdateOrderRequestDto,
  ): Promise<OrderResponseDto> {
    const input = {
      customerName: request.customerName,
      status: request.status,
      currency: request.currency,
      lines: toLineDrafts(request.lines),
    } as UpdateOrderInput;

    const order = await this.updateOrderService.execute(
      orderId,
      input,
      request.version,
    );
    return toOrderResponse(order);
  }

  @Delete(':orderId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('orderId') orderId: string): Promise<void> {
    await this.deleteOrderService.execute(orderId);
  }
}

function toLineDrafts(
  lines: readonly OrderLinePayload[] | undefined,
): OrderLineDraft[] {
  if (!Array.isArray(lines)) {
    return [];
  }

  return lines.map((line) => ({
    productId: line.productId,
    description: line.description,
    quantity: line.quantity,
    unitPrice: line.unitPrice,
  }));
}

function toOrderResponse(order: Order): OrderResponseDto {
  return {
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
  } as OrderResponseDto;
}