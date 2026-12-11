import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { DynamoDbConfig } from '../../config/dynamodb.config';

export type DynamoDbClientFactory = (config: DynamoDbConfig) => DynamoDBDocumentClient;

/** Error de configuración: el cliente no debe construirse con datos incompletos o inválidos. */
export class DynamoDbConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DynamoDbConfigurationError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function normalize(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function validateEndpoint(endpoint: unknown): void {
  const rawEndpoint = normalize(endpoint);
  if (!rawEndpoint) {
    return;
  }
  let parsed: URL;
  try {
    parsed = new URL(rawEndpoint);
  } catch {
    throw new DynamoDbConfigurationError(
      `El endpoint de DynamoDB no es una URL válida: "${rawEndpoint}".`,
    );
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new DynamoDbConfigurationError(
      `El endpoint de DynamoDB debe usar HTTP o HTTPS: "${rawEndpoint}".`,
    );
  }
}

function requireRegion(config: DynamoDbConfig): string {
  const region = normalize(config?.region);
  if (!region) {
    throw new DynamoDbConfigurationError(
      'La región de AWS es obligatoria: define AWS_REGION o AWS_DEFAULT_REGION.',
    );
  }
  return region;
}

function requireTableName(config: DynamoDbConfig): string {
  const tableName = normalize(config?.tableName);
  if (!tableName) {
    throw new DynamoDbConfigurationError(
      'El nombre de la tabla de órdenes es obligatorio: define ORDERS_TABLE_NAME.',
    );
  }
  return tableName;
}

function configurationSignature(config: DynamoDbConfig): string {
  return JSON.stringify([
    normalize(config.region),
    normalize(config.tableName),
    normalize(config.endpoint),
    config.maxAttempts,
    config.retryMode,
  ]);
}

function createDefaultClient(config: DynamoDbConfig): DynamoDBDocumentClient {
  const clientConfig: ConstructorParameters<typeof DynamoDBClient>[0] = {
    region: requireRegion(config),
  };
  const endpoint = normalize(config.endpoint);
  if (endpoint) {
    clientConfig.endpoint = endpoint;
  }
  if (Number.isInteger(config.maxAttempts) && config.maxAttempts > 0) {
    clientConfig.maxAttempts = config.maxAttempts;
  }
  if (config.retryMode === 'standard' || config.retryMode === 'adaptive') {
    clientConfig.retryMode = config.retryMode;
  }
  const baseClient = new DynamoDBClient(clientConfig);
  return DynamoDBDocumentClient.from(baseClient, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
  });
}

/**
 * Construye y reutiliza el cliente de DynamoDB. Las credenciales nunca se
 * reciben como literales: las resuelve la cadena estándar del SDK en servidor.
 */
export class DynamoDbClientProvider {
  private readonly clientFactory: DynamoDbClientFactory;
  private client?: DynamoDBDocumentClient;
  private clientSignature?: string;

  constructor(
    private readonly config: DynamoDbConfig,
    clientFactory?: DynamoDbClientFactory,
  ) {
    if (!config || typeof config !== 'object') {
      throw new DynamoDbConfigurationError(
        'La configuración de DynamoDB es obligatoria para construir el proveedor.',
      );
    }
    validateEndpoint(config.endpoint);
    this.clientFactory = clientFactory ?? createDefaultClient;
  }

  create(config: DynamoDbConfig = this.config): DynamoDBDocumentClient {
    if (!config || typeof config !== 'object') {
      throw new DynamoDbConfigurationError(
        'La configuración de DynamoDB es obligatoria para crear el cliente.',
      );
    }
    validateEndpoint(config.endpoint);
    const region = requireRegion(config);
    const tableName = requireTableName(config);
    const signature = configurationSignature({ ...config, region, tableName });
    if (this.client && this.clientSignature === signature) {
      return this.client;
    }
    const client = this.clientFactory(config);
    this.client = client;
    this.clientSignature = signature;
    return client;
  }

  getTableName(): string {
    return requireTableName(this.config);
  }

  async destroy(): Promise<void> {
    const client = this.client;
    this.client = undefined;
    this.clientSignature = undefined;
    const destroy = (client as unknown as { destroy?: () => void } | undefined)?.destroy;
    if (typeof destroy === 'function') {
      destroy.call(client);
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.destroy();
  }
}