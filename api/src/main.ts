import 'reflect-metadata';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { OrderExceptionFilter } from './interfaces/http/order-exception.filter';

const DEFAULT_PORT = 3000;
const GLOBAL_PREFIX = '';
const DEFAULT_LOCAL_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
];

// Punto de entrada: arquitectura hexagonal. El bootstrap solo configura el
// transporte HTTP (prefijo, CORS, validacion y filtro de errores) y delega la
// logica en los modulos de dominio y aplicacion.
function resolvePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT must be an integer between 1 and 65535; received "${rawPort}".`);
  }
  return port;
}

function resolveCorsOrigins(rawOrigins: string | undefined): string[] {
  if (rawOrigins === undefined || rawOrigins.trim() === '') {
    return DEFAULT_LOCAL_ORIGINS;
  }

  const origins = rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (origins.length === 0) {
    throw new Error('CORS_ORIGINS must contain at least one valid origin.');
  }
  return origins;
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    cors: false,
    bufferLogs: false,
  });

  // El contrato expone las rutas sin prefijo (/orders, /health); el cliente
  // compone la base http://localhost:3000/api. Por eso no se aplica prefijo global.
  if (GLOBAL_PREFIX.length > 0) {
    app.setGlobalPrefix(GLOBAL_PREFIX);
  }

  app.enableCors({
    origin: resolveCorsOrigins(process.env.CORS_ORIGINS ?? process.env.CORS_ORIGIN),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'If-Match'],
    exposedHeaders: ['ETag'],
    maxAge: 600,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
      validationError: { target: false, value: false },
    }),
  );
  app.useGlobalFilters(new OrderExceptionFilter());
  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port, '0.0.0.0');

  logger.log(`Orders API listening on http://localhost:${port}`);
  logger.log('DynamoDB credentials and client configuration remain server-side.');
}

void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  const message = error instanceof Error ? error.message : String(error);
  logger.error(`Orders API failed to start: ${message}`);
  process.exitCode = 1;
});