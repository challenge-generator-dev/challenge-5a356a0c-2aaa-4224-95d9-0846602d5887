import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { OrdersModule } from './orders/orders.module';

const ENV_FILES = ['.env.local', '.env'];
const MAX_ALLOWED_ATTEMPTS = 10;

function parseIntegerSetting(
  environment: Record<string, unknown>,
  key: string,
  minimum: number,
  maximum: number,
): void {
  const rawValue = environment[key];
  if (rawValue === undefined || rawValue === '') {
    return;
  }

  const parsed = Number(rawValue);
  if (!Number.isInteger(parsed) || parsed < minimum || parsed > maximum) {
    throw new Error(
      `${key} must be an integer between ${minimum} and ${maximum}; received "${String(rawValue)}".`,
    );
  }

  environment[key] = String(parsed);
}

function validateEnvironment(
  environment: Record<string, unknown>,
): Record<string, unknown> {
  const validated = { ...environment };

  parseIntegerSetting(validated, 'PORT', 1, 65535);
  parseIntegerSetting(
    validated,
    'DYNAMODB_MAX_ATTEMPTS',
    1,
    MAX_ALLOWED_ATTEMPTS,
  );
  parseIntegerSetting(validated, 'AWS_MAX_ATTEMPTS', 1, MAX_ALLOWED_ATTEMPTS);
  parseIntegerSetting(
    validated,
    'DYNAMODB_MAX_RETRIES',
    0,
    MAX_ALLOWED_ATTEMPTS,
  );

  const rawEndpoint = validated.DYNAMODB_ENDPOINT;
  if (typeof rawEndpoint === 'string' && rawEndpoint.trim().length > 0) {
    let endpoint: URL;
    try {
      endpoint = new URL(rawEndpoint);
    } catch {
      throw new Error('DYNAMODB_ENDPOINT must be a valid absolute URL.');
    }

    if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
      throw new Error('DYNAMODB_ENDPOINT must use the http or https protocol.');
    }
    validated.DYNAMODB_ENDPOINT = endpoint.toString().replace(/\/$/, '');
  }

  return validated;
}

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      envFilePath: ENV_FILES,
      validate: validateEnvironment,
    }),
    OrdersModule,
  ],
})
export class AppModule {}