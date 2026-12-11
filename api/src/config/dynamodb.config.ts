export interface DynamoDbConfig {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
  readonly maxAttempts: number;
  readonly retryMode: DynamoDbRetryMode;
}

export type DynamoDbRetryMode = 'standard' | 'adaptive';
export type DynamoDbSettings = DynamoDbConfig;
export type EnvironmentSource = NodeJS.ProcessEnv | Record<string, string | undefined>;

export const DYNAMODB_CONFIG_TOKEN = Symbol('DYNAMODB_CONFIG');
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_MAX_ATTEMPTS = 3;

const RETRY_MODES: readonly DynamoDbRetryMode[] = ['standard', 'adaptive'];

function readFirst(environment: EnvironmentSource, names: readonly string[]): string | undefined {
  for (const name of names) {
    const value = environment[name];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

function parseInteger(
  rawValue: string | undefined,
  variableName: string,
  fallback: number,
  minimum: number,
  maximum: number,
): number {
  if (rawValue === undefined) {
    return fallback;
  }

  const parsed = Number(rawValue);
  if (!Number.isInteger(parsed) || parsed < minimum || parsed > maximum) {
    throw new RangeError(
      `${variableName} debe ser un entero entre ${minimum} y ${maximum}; se recibió "${rawValue}".`,
    );
  }
  return parsed;
}

function parseRetryMode(rawValue: string | undefined): DynamoDbRetryMode {
  if (rawValue === undefined) {
    return 'standard';
  }

  const normalized = rawValue.toLowerCase();
  const matched = RETRY_MODES.find((mode) => mode === normalized);
  if (matched === undefined) {
    throw new Error('DYNAMODB_RETRY_MODE debe ser "standard" o "adaptive".');
  }
  return matched;
}

/**
 * Resuelve únicamente configuración no secreta. Las credenciales se delegan a la
 * cadena estándar del SDK para que nunca queden escritas en el repositorio.
 */
export function loadDynamoDbConfig(environment: EnvironmentSource = process.env): DynamoDbConfig {
  const region =
    readFirst(environment, ['AWS_REGION', 'AWS_DEFAULT_REGION']) ?? DEFAULT_AWS_REGION;
  const tableName =
    readFirst(environment, ['ORDERS_TABLE_NAME', 'DYNAMODB_TABLE_NAME']) ??
    DEFAULT_ORDERS_TABLE_NAME;
  const endpoint = readFirst(environment, ['DYNAMODB_ENDPOINT', 'AWS_DYNAMODB_ENDPOINT']);
  const maxAttempts = parseInteger(
    readFirst(environment, [
      'DYNAMODB_MAX_ATTEMPTS',
      'AWS_MAX_ATTEMPTS',
      'DYNAMODB_MAX_RETRIES',
    ]),
    'DYNAMODB_MAX_ATTEMPTS',
    DEFAULT_MAX_ATTEMPTS,
    1,
    10,
  );
  const retryMode = parseRetryMode(readFirst(environment, ['DYNAMODB_RETRY_MODE']));

  return {
    region,
    tableName,
    maxAttempts,
    retryMode,
    ...(endpoint !== undefined ? { endpoint: endpoint.replace(/\/+$/, '') } : {}),
  };
}

export function toDynamoDbClientOptions(config: DynamoDbConfig): {
  region: string;
  maxAttempts: number;
  retryMode: DynamoDbRetryMode;
  endpoint?: string;
} {
  return {
    region: config.region,
    maxAttempts: config.maxAttempts,
    retryMode: config.retryMode,
    ...(config.endpoint !== undefined ? { endpoint: config.endpoint } : {}),
  };
}

export const getDynamoDbConfig = loadDynamoDbConfig;
export const resolveDynamoDbConfig = loadDynamoDbConfig;

export default loadDynamoDbConfig;