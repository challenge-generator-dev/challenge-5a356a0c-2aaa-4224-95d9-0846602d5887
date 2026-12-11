import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { DynamoDbClientProvider } from '../../infrastructure/dynamodb/dynamodb-client.provider';
import { ErrorResponseDto, HealthResponseDto } from './order-http.dto';

const SERVICE_NAME = 'orders-api';

/**
 * Verifica que el proceso puede construir el cliente configurado y que existe
 * un nombre de tabla utilizable. No ejecuta operaciones de negocio ni expone
 * configuracion interna de AWS.
 */
@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(private readonly dynamoDbClientProvider: DynamoDbClientProvider) {}

  @Get()
  async check(): Promise<HealthResponseDto> {
    try {
      const client = this.dynamoDbClientProvider.create();
      const tableName = this.dynamoDbClientProvider.getTableName();

      if (!client || typeof client.send !== 'function') {
        throw new Error('El cliente DynamoDB no expone una operacion de envio valida.');
      }

      if (typeof tableName !== 'string' || tableName.trim().length === 0) {
        throw new Error('El nombre de la tabla de ordenes no esta configurado.');
      }

      return {
        status: 'ok',
        service: SERVICE_NAME,
      } as HealthResponseDto;
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      this.logger.error('La verificacion de salud fallo: ' + reason);
      throw new HttpException(buildUnavailableBody(), HttpStatus.SERVICE_UNAVAILABLE);
    }
  }
}

function buildUnavailableBody(): ErrorResponseDto {
  return {
    code: 'SERVICE_UNAVAILABLE',
    message: 'El servicio de ordenes no esta disponible.',
    details: ['No fue posible inicializar el acceso a la tabla de ordenes.'],
  } as ErrorResponseDto;
}