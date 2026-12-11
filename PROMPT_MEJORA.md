# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/application/orders/create-order.service.ts` — La pieza p3 (Validación de entradas y orquestación del caso de uso de creación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/orders/list-orders.service.ts` — La pieza p5 (Consultas de órdenes y semántica de recurso inexistente, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/orders/update-order.service.ts` — La pieza p7 (Reglas de actualización y concurrencia optimista, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/orders/delete-order.service.ts` — La pieza p9 (Borrado condicionado y reglas de existencia, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/CreateOrderForm.tsx` — La pieza p4 (Formularios React y manejo de estados de envío, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/OrdersPage.tsx` — La pieza p6 (Carga de datos y estados de interfaz en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/EditOrderForm.tsx` — La pieza p8 (Edición en React y recuperación ante conflictos, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/DeleteOrderButton.tsx` — La pieza p10 (Confirmación de acciones destructivas y consistencia de la vista, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB |
| `client` | `client/` | chapter, support | client | React | React |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000/api):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`
  - `GET /health`
- `client` expone http (api: http://localhost:3000/api):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`
  - `GET /health`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos corruptos — arreglar primero

El contenido no corresponde a la extension. Regeneralos completos:

- `api/tsconfig.json` — El contenido no corresponde a un archivo json. Hay que regenerarlo completo.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `api/src/acceptance/f1.test.ts`

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB
- Tiempo estimado: 20 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial del proyecto — objetivo: Establecer el entorno de desarrollo y configurar la conexión a DynamoDB. — entregable (NO resolver): Proyecto React configurado con conexión a DynamoDB.
- Fase 2: Implementación de la creación de ordenes — objetivo: Implementar la funcionalidad para crear nuevas ordenes en DynamoDB. — entregable (NO resolver): Funcionalidad para crear nuevas ordenes en DynamoDB.
- Fase 3: Implementación de la lectura de ordenes — objetivo: Implementar la funcionalidad para leer ordenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad para leer ordenes existentes en DynamoDB.
- Fase 4: Implementación de la actualización de ordenes — objetivo: Implementar la funcionalidad para actualizar ordenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad para actualizar ordenes existentes en DynamoDB.
- Fase 5: Implementación de la eliminación de ordenes — objetivo: Implementar la funcionalidad para eliminar ordenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad para eliminar ordenes existentes en DynamoDB.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@nestjs/common": "10.4.22",
    "@nestjs/config": "4.0.4",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "@types/supertest": "7.2.1",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "express": "5.3.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
// Restricción c1 [tool] Terraform: infraestructura declarada con terraform, required_providers y aws_dynamodb_table.
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/config/dynamodb.config.ts ===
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

// === ARCHIVO: api/src/domain/orders/order.model.ts ===
import { OrderValidationError } from './order.errors';

export const OrderStatus = {
  CREATED: 'CREATED',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
} as const;

export type KnownOrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export type OrderStatus = KnownOrderStatus | (string & Record<never, never>);

export const ORDER_STATUSES: readonly KnownOrderStatus[] = Object.values(OrderStatus);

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

export interface OrderLineDraft {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface NewOrderData {
  orderId: string;
  customerId: string;
  customerName: string;
  currency: string;
  lines: readonly OrderLineDraft[];
  status?: OrderStatus;
  createdAt?: string;
}

export interface OrderChanges {
  customerName: string;
  status: OrderStatus;
  currency: string;
  lines: readonly OrderLineDraft[];
}

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) {
    throw new OrderValidationError('Los importes de la orden deben ser números finitos.');
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateLineTotal(quantity: number, unitPrice: number): number {
  if (!Number.isFinite(quantity) || quantity <= 0) {
    throw new OrderValidationError('La cantidad de cada línea debe ser mayor que cero.');
  }
  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    throw new OrderValidationError('El precio unitario no puede ser negativo.');
  }
  return roundMoney(quantity * unitPrice);
}

export function calculateOrderTotal(lines: readonly OrderLine[]): number {
  return roundMoney(lines.reduce((total, line) => total + line.lineTotal, 0));
}

export function buildOrderLine(draft: OrderLineDraft): OrderLine {
  return {
    productId: draft.productId.trim(),
    description: draft.description.trim(),
    quantity: draft.quantity,
    unitPrice: roundMoney(draft.unitPrice),
    lineTotal: calculateLineTotal(draft.quantity, draft.unitPrice),
  };
}

export function buildOrderLines(drafts: readonly OrderLineDraft[]): OrderLine[] {
  return drafts.map((draft) => buildOrderLine(draft));
}

export function isOrderStatus(value: string): value is KnownOrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function collectOrderIssues(order: Order): string[] {
  const issues: string[] = [];

  if (!order.orderId?.trim()) issues.push('orderId es obligatorio.');
  if (!order.customerId?.trim()) issues.push('customerId es obligatorio.');
  if (!order.customerName?.trim()) issues.push('customerName es obligatorio.');
  if (!order.currency?.trim()) issues.push('currency es obligatorio.');
  if (!order.status?.trim()) issues.push('status es obligatorio.');
  if (!Number.isInteger(order.version) || order.version < 1) {
    issues.push('version debe ser un entero mayor o igual que uno.');
  }
  if (!Array.isArray(order.lines) || order.lines.length === 0) {
    issues.push('La orden debe contener al menos una línea.');
  }

  order.lines?.forEach((line, index) => {
    if (!line.productId?.trim()) issues.push(`lines[${index}].productId es obligatorio.`);
    if (!line.description?.trim()) issues.push(`lines[${index}].description es obligatorio.`);
    if (!Number.isFinite(line.quantity) || line.quantity <= 0) {
      issues.push(`lines[${index}].quantity debe ser mayor que cero.`);
    }
    if (!Number.isFinite(line.unitPrice) || line.unitPrice < 0) {
      issues.push(`lines[${index}].unitPrice no puede ser negativo.`);
    }
  });

  return issues;
}

export function assertValidOrder(order: Order): void {
  const issues = collectOrderIssues(order);
  if (issues.length > 0) {
    throw new OrderValidationError(issues);
  }
}

export function createOrder(data: NewOrderData): Order {
  const timestamp = data.createdAt ?? new Date().toISOString();
  const lines = buildOrderLines(data.lines);
  const order: Order = {
    orderId: data.orderId,
    customerId: data.customerId,
    customerName: data.customerName.trim(),
    status: data.status ?? OrderStatus.PENDING,
    currency: data.currency.trim().toUpperCase(),
    lines,
    totalAmount: calculateOrderTotal(lines),
    version: 1,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  assertValidOrder(order);
  return order;
}

export function applyOrderChanges(
  current: Order,
  changes: OrderChanges,
  updatedAt: string = new Date().toISOString(),
): Order {
  const lines = buildOrderLines(changes.lines);
  const updated: Order = {
    ...current,
    customerName: changes.customerName.trim(),
    status: changes.status,
    currency: changes.currency.trim().toUpperCase(),
    lines,
    totalAmount: calculateOrderTotal(lines),
    version: current.version + 1,
    updatedAt,
  };

  assertValidOrder(updated);
  return updated;
}

// === ARCHIVO: api/src/domain/orders/order-store.port.ts ===
import type { Order } from './order.model';

export const ORDER_STORE_PORT = Symbol('ORDER_STORE_PORT');
export const ORDER_STORE = ORDER_STORE_PORT;
export const ORDER_STORE_TOKEN = ORDER_STORE_PORT;
export const ORDER_REPOSITORY_PORT = ORDER_STORE_PORT;

export type OrderId = string;
export type OrderVersion = number;

/**
 * Puerto de salida del agregado Order, definido por el dominio.
 * La infraestructura lo implementa; el dominio desconoce claves, índices,
 * expresiones de condición y cualquier tipo del SDK de DynamoDB.
 *
 * Contrato de escritura:
 * - create falla si la orden ya existe.
 * - update exige la versión esperada para detectar escrituras concurrentes.
 * - delete falla si la orden no existe.
 */
export interface OrderStorePort {
  create(order: Order): Promise<void>;
  findAll(): Promise<Order[]>;
  findById(orderId: OrderId): Promise<Order | null | undefined>;
  update(order: Order, expectedVersion: OrderVersion): Promise<void>;
  delete(orderId: OrderId): Promise<void>;
}

export type OrderStore = OrderStorePort;
export type OrderRepositoryPort = OrderStorePort;
export type OrderRepository = OrderStorePort;

// === ARCHIVO: api/src/domain/orders/order.errors.ts ===
// Jerarquía de errores de dominio de órdenes. Cada error se traduce a un código estable que la capa HTTP expone.

export type OrderErrorCode =
  | 'ORDER_VALIDATION_ERROR'
  | 'ORDER_NOT_FOUND'
  | 'ORDER_CONFLICT'
  | 'ORDER_VERSION_CONFLICT'
  | 'ORDER_ALREADY_EXISTS'
  | 'ORDER_PERSISTENCE_ERROR';

export interface OrderErrorBody {
  code: string;
  message: string;
  details: string[];
}

export abstract class OrderError extends Error {
  abstract readonly code: OrderErrorCode;
  readonly details: string[];

  protected constructor(message: string, details: readonly string[] = [], cause?: unknown) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = new.target.name;
    this.details = [...details];
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): OrderErrorBody {
    return {
      code: this.code,
      message: this.message,
      details: [...this.details],
    };
  }
}

export class OrderValidationError extends OrderError {
  readonly code = 'ORDER_VALIDATION_ERROR' as const;

  constructor(detailsOrMessage: string | readonly string[] = [], message?: string) {
    const details = Array.isArray(detailsOrMessage) ? [...detailsOrMessage] : [];
    const resolvedMessage =
      message ??
      (typeof detailsOrMessage === 'string'
        ? detailsOrMessage
        : 'La orden contiene datos inválidos.');
    super(resolvedMessage, details);
  }
}

export class OrderNotFoundError extends OrderError {
  readonly code = 'ORDER_NOT_FOUND' as const;
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(message ?? `No existe una orden con identificador "${orderId}".`, [
      `orderId: ${orderId}`,
    ]);
    this.orderId = orderId;
  }
}

export class OrderConflictError extends OrderError {
  readonly code: OrderErrorCode = 'ORDER_CONFLICT';

  constructor(message: string, details: readonly string[] = [], cause?: unknown) {
    super(message, details, cause);
  }
}

export class OrderVersionConflictError extends OrderConflictError {
  readonly code = 'ORDER_VERSION_CONFLICT' as const;
  readonly orderId: string;
  readonly expectedVersion: number;
  readonly actualVersion?: number;

  constructor(orderId: string, expectedVersion: number, actualVersion?: number) {
    const currentDescription =
      actualVersion === undefined ? 'una versión distinta' : `la versión ${actualVersion}`;
    super(
      `La orden "${orderId}" fue modificada por otro proceso; se esperaba la versión ${expectedVersion} y existe ${currentDescription}.`,
      [
        `orderId: ${orderId}`,
        `expectedVersion: ${expectedVersion}`,
        ...(actualVersion === undefined ? [] : [`actualVersion: ${actualVersion}`]),
      ],
    );
    this.orderId = orderId;
    this.expectedVersion = expectedVersion;
    this.actualVersion = actualVersion;
  }
}

export class OrderAlreadyExistsError extends OrderConflictError {
  readonly code = 'ORDER_ALREADY_EXISTS' as const;
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(message ?? `Ya existe una orden con identificador "${orderId}".`, [
      `orderId: ${orderId}`,
    ]);
    this.orderId = orderId;
  }
}

export interface OrderPersistenceContext {
  message?: string;
  orderId?: string;
  operation?: string;
  cause?: unknown;
  details?: readonly string[];
}

const DEFAULT_PERSISTENCE_MESSAGE = 'No se pudo completar la operación de persistencia de órdenes.';

function normalizePersistenceContext(
  contextOrCause?: unknown,
  explicitCause?: unknown,
): OrderPersistenceContext {
  if (typeof contextOrCause === 'string') {
    return { orderId: contextOrCause, cause: explicitCause };
  }
  if (contextOrCause instanceof Error) {
    return { cause: contextOrCause };
  }
  if (contextOrCause !== null && typeof contextOrCause === 'object') {
    return contextOrCause as OrderPersistenceContext;
  }
  return { cause: explicitCause };
}

/**
 * Error de persistencia. Acepta dos formas de invocación:
 * - new OrderPersistenceError(mensaje, contexto | causa, causa?)
 * - new OrderPersistenceError(contexto) con message opcional dentro del contexto.
 */
export class OrderPersistenceError extends OrderError {
  readonly code = 'ORDER_PERSISTENCE_ERROR' as const;
  readonly orderId?: string;
  readonly operation?: string;
  readonly originalCause?: unknown;

  constructor(
    messageOrContext?: string | OrderPersistenceContext,
    contextOrCause?: unknown,
    explicitCause?: unknown,
  ) {
    const context =
      typeof messageOrContext === 'string'
        ? normalizePersistenceContext(contextOrCause, explicitCause)
        : normalizePersistenceContext(messageOrContext, explicitCause ?? contextOrCause);
    const message =
      typeof messageOrContext === 'string'
        ? messageOrContext
        : (context.message ?? DEFAULT_PERSISTENCE_MESSAGE);
    const details = [
      ...(context.operation !== undefined ? [`operation: ${context.operation}`] : []),
      ...(context.orderId !== undefined ? [`orderId: ${context.orderId}`] : []),
      ...(context.details ?? []),
    ];
    super(message, details, context.cause);
    this.orderId = context.orderId;
    this.operation = context.operation;
    this.originalCause = context.cause;
  }
}

export {
  OrderError as OrderDomainError,
  OrderValidationError as InvalidOrderError,
  OrderNotFoundError as OrderNotFound,
  OrderVersionConflictError as OptimisticLockError,
  OrderPersistenceError as PersistenceError,
};

// === ARCHIVO: api/src/application/orders/order-inputs.ts ===
import { OrderLineDraft, OrderStatus, isOrderStatus } from '../../domain/orders/order.model';

// Entradas de los casos de uso de órdenes. La normalización ocurre aquí, antes de llegar al dominio.

export interface OrderLineInput extends OrderLineDraft {}

export interface CreateOrderInput {
  customerId: string;
  customerName: string;
  currency: string;
  lines: OrderLineInput[];
}

export interface UpdateOrderInput {
  customerName: string;
  status: OrderStatus;
  currency: string;
  lines: OrderLineInput[];
  version: number;
}

export type CreateOrderCommand = CreateOrderInput;
export type UpdateOrderCommand = UpdateOrderInput;
export type OrderLineCommand = OrderLineInput;

export function normalizeCurrency(currency: string): string {
  return currency.trim().toUpperCase();
}

export function normalizeOrderLineInput(line: OrderLineInput): OrderLineInput {
  return {
    productId: line.productId.trim(),
    description: line.description.trim(),
    quantity: line.quantity,
    unitPrice: line.unitPrice,
  };
}

export function normalizeCreateOrderInput(input: CreateOrderInput): CreateOrderInput {
  return {
    customerId: input.customerId.trim(),
    customerName: input.customerName.trim(),
    currency: normalizeCurrency(input.currency),
    lines: input.lines.map((line) => normalizeOrderLineInput(line)),
  };
}

export function normalizeUpdateOrderInput(input: UpdateOrderInput): UpdateOrderInput {
  return {
    customerName: input.customerName.trim(),
    status: isOrderStatus(input.status) ? input.status : input.status.trim().toUpperCase(),
    currency: normalizeCurrency(input.currency),
    lines: input.lines.map((line) => normalizeOrderLineInput(line)),
    version: input.version,
  };
}

export function hasValidVersion(version: number): boolean {
  return Number.isInteger(version) && version >= 1;
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-client.provider.ts ===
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

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamo-order.store.ts ===
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import { DynamoDbConfig } from '../../config/dynamodb.config';
import { Order, OrderLine } from '../../domain/orders/order.model';
import {
  OrderAlreadyExistsError,
  OrderNotFoundError,
  OrderPersistenceError,
  OrderVersionConflictError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';

/** Superficie mínima del DocumentClient usada por el adaptador; facilita dobles en pruebas. */
export interface DocumentClientLike {
  send(command: unknown): Promise<any>;
}

const ORDER_KEY_PREFIX = 'ORDER#';
const METADATA_SORT_KEY = 'METADATA';
const ORDER_INDEX_NAME = 'gsi1';
const ORDER_INDEX_PARTITION = 'ORDER';

function isConditionalCheckFailed(error: unknown): boolean {
  if (error instanceof ConditionalCheckFailedException) {
    return true;
  }
  const candidate = error as { name?: string; __type?: string } | null;
  const typeName = candidate?.name ?? candidate?.__type ?? '';
  return typeName.includes('ConditionalCheckFailed');
}

function buildPersistenceError(
  operation: string,
  orderId: string | undefined,
  cause: unknown,
): OrderPersistenceError {
  const reason = cause instanceof Error ? cause.message : String(cause);
  return new OrderPersistenceError({
    orderId,
    operation,
    cause,
    details: [`No fue posible completar la operación ${operation} en DynamoDB: ${reason}`],
  });
}

function toOrderLine(raw: Record<string, unknown>): OrderLine {
  const quantity = Number(raw.quantity ?? 0);
  const unitPrice = Number(raw.unitPrice ?? 0);
  const storedTotal = raw.lineTotal;
  return {
    productId: String(raw.productId ?? ''),
    description: String(raw.description ?? ''),
    quantity,
    unitPrice,
    lineTotal: storedTotal === undefined ? 0 : Number(storedTotal),
  };
}

/**
 * Adaptador DynamoDB del puerto de órdenes. Usa DocumentClient, condiciones de
 * escritura y traduce los fallos del SDK a errores del dominio.
 */
export class DynamoOrderStore implements OrderStorePort {
  private readonly documentClient: DocumentClientLike;
  private readonly tableName: string;

  constructor(
    documentClient: DocumentClientLike | DynamoDBDocumentClient,
    tableNameOrConfig: string | Pick<DynamoDbConfig, 'tableName'>,
  ) {
    this.documentClient = documentClient as DocumentClientLike;
    const configuredName =
      typeof tableNameOrConfig === 'string'
        ? tableNameOrConfig
        : tableNameOrConfig?.tableName;
    if (!configuredName || !configuredName.trim()) {
      throw new Error('El nombre de la tabla de órdenes es obligatorio para el adaptador.');
    }
    this.tableName = configuredName.trim();
  }

  async create(order: Order): Promise<void> {
    await this.put(order);
  }

  async findAll(): Promise<Order[]> {
    return this.query();
  }

  async findById(orderId: string): Promise<Order | null> {
    return this.get(orderId);
  }

  async put(order: Order): Promise<void> {
    try {
      await this.documentClient.send(
        new PutCommand({
          TableName: this.tableName,
          Item: this.toItem(order),
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderAlreadyExistsError(order.orderId);
      }
      throw buildPersistenceError('put', order.orderId, error);
    }
  }

  async get(orderId: string): Promise<Order | null> {
    try {
      const result = await this.documentClient.send(
        new GetCommand({
          TableName: this.tableName,
          Key: { pk: this.partitionKey(orderId), sk: METADATA_SORT_KEY },
          ConsistentRead: true,
        }),
      );
      if (!result?.Item) {
        return null;
      }
      return this.toOrder(result.Item as Record<string, unknown>);
    } catch (error) {
      throw buildPersistenceError('get', orderId, error);
    }
  }

  async query(): Promise<Order[]> {
    try {
      const result = await this.documentClient.send(
        new QueryCommand({
          TableName: this.tableName,
          IndexName: ORDER_INDEX_NAME,
          KeyConditionExpression: 'gsi1pk = :partition',
          ExpressionAttributeValues: { ':partition': ORDER_INDEX_PARTITION },
          ScanIndexForward: false,
        }),
      );
      const items = Array.isArray(result?.Items) ? result.Items : [];
      return items.map((item: Record<string, unknown>) => this.toOrder(item));
    } catch (error) {
      throw buildPersistenceError('query', undefined, error);
    }
  }

  async update(order: Order, expectedVersion: number): Promise<void> {
    try {
      await this.documentClient.send(
        new PutCommand({
          TableName: this.tableName,
          Item: this.toItem(order),
          ConditionExpression: 'attribute_exists(pk) AND #version = :expectedVersion',
          ExpressionAttributeNames: { '#version': 'version' },
          ExpressionAttributeValues: { ':expectedVersion': expectedVersion },
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        const current = await this.get(order.orderId);
        if (!current) {
          throw new OrderNotFoundError(order.orderId);
        }
        throw new OrderVersionConflictError(
          order.orderId,
          expectedVersion,
          current.version,
        );
      }
      throw buildPersistenceError('update', order.orderId, error);
    }
  }

  async delete(orderId: string): Promise<void> {
    try {
      await this.documentClient.send(
        new DeleteCommand({
          TableName: this.tableName,
          Key: { pk: this.partitionKey(orderId), sk: METADATA_SORT_KEY },
          ConditionExpression: 'attribute_exists(pk)',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFoundError(orderId);
      }
      throw buildPersistenceError('delete', orderId, error);
    }
  }

  private partitionKey(orderId: string): string {
    return `${ORDER_KEY_PREFIX}${orderId}`;
  }

  private toItem(order: Order): Record<string, unknown> {
    return {
      pk: this.partitionKey(order.orderId),
      sk: METADATA_SORT_KEY,
      gsi1pk: ORDER_INDEX_PARTITION,
      gsi1sk: `${order.createdAt}#${order.orderId}`,
      entityType: 'ORDER',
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
    };
  }

  private toOrder(item: Record<string, unknown>): Order {
    const rawLines = Array.isArray(item.lines) ? item.lines : [];
    return {
      orderId: String(item.orderId ?? ''),
      customerId: String(item.customerId ?? ''),
      customerName: String(item.customerName ?? ''),
      status: String(item.status ?? 'PENDING'),
      currency: String(item.currency ?? ''),
      lines: rawLines.map((line) => toOrderLine(line as Record<string, unknown>)),
      totalAmount: Number(item.totalAmount ?? 0),
      version: Number(item.version ?? 0),
      createdAt: String(item.createdAt ?? ''),
      updatedAt: String(item.updatedAt ?? ''),
    };
  }
}

// === ARCHIVO: api/src/application/orders/create-order.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import { Order, OrderLine } from '../../domain/orders/order.model';
import { OrderStorePort } from '../../domain/orders/order-store.port';
import { CreateOrderInput } from './order-inputs';

export type OrderIdGenerator = () => string;
export type Clock = () => Date;

const INITIAL_STATUS = 'PENDING';
const INITIAL_VERSION = 1;
const MONEY_FACTOR = 100;

function normalize(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * MONEY_FACTOR) / MONEY_FACTOR;
}

function isValidAmount(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Caso de uso de creación: valida y normaliza la entrada, calcula importes,
 * asigna identidad/estado/versión iniciales y delega la escritura en el puerto.
 */
export class CreateOrderService {
  private readonly generateOrderId: OrderIdGenerator;
  private readonly now: Clock;

  constructor(
    private readonly orderStore: OrderStorePort,
    generateOrderId?: OrderIdGenerator,
    now?: Clock,
  ) {
    this.generateOrderId = generateOrderId ?? (() => randomUUID());
    this.now = now ?? (() => new Date());
  }

  async execute(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private buildLines(
    rawLines: CreateOrderInput['lines'] | undefined,
    issues: string[],
  ): OrderLine[] {
    throw new Error('TODO(reto): buildLines');
  }
}

// === ARCHIVO: api/src/application/orders/list-orders.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../domain/orders/order.model';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';

/**
 * Casos de uso de lectura del agregado de órdenes.
 *
 * La colección se expone con un orden de presentación estable: primero las
 * órdenes más recientes y, para fechas iguales, orden alfabético por
 * identificador. Así la interfaz no depende del orden físico de DynamoDB.
 */
export class ListOrdersService {
  constructor(private readonly orderStore: OrderStorePort) {}

  async execute(): Promise<Order[]> {
    throw new Error('TODO(reto): execute');
  }

  async getById(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): getById');
  }
}

// === ARCHIVO: api/src/application/orders/update-order.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order, OrderLine } from '../../domain/orders/order.model';
import {
  OrderConflictError,
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';
import { UpdateOrderInput } from './order-inputs';

interface UpdateOrderPayload {
  customerName?: unknown;
  status?: unknown;
  currency?: unknown;
  lines?: unknown;
}

interface ValidatedLine {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Caso de uso de actualización de órdenes.
 *
 * Aplica las reglas de negocio antes de tocar la persistencia: valida los
 * campos modificables, comprueba que la transición de estado sea legal y
 * delega en el puerto una escritura condicionada a la versión esperada.
 */
export class UpdateOrderService {
  private static readonly ALLOWED_TRANSITIONS: Readonly<
    Record<string, readonly string[]>
  > = {
    PENDING: ['CONFIRMED', 'CANCELLED'],
    CONFIRMED: ['SHIPPED', 'CANCELLED'],
    SHIPPED: ['DELIVERED'],
    DELIVERED: [],
    CANCELLED: [],
  };

  private readonly now: () => Date;

  constructor(
    private readonly orderStore: OrderStorePort,
    now?: () => Date,
  ) {
    this.now = now ?? (() => new Date());
  }

  async execute(
    orderId: string,
    input: UpdateOrderInput,
    expectedVersion: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private requiredText(
    value: unknown,
    fieldName: string,
    issues: string[],
  ): string {
    throw new Error('TODO(reto): requiredText');
  }

  private normalizeLines(rawLines: unknown, issues: string[]): ValidatedLine[] {
    throw new Error('TODO(reto): normalizeLines');
  }

  private assertTransitionAllowed(
    currentStatusValue: unknown,
    nextStatus: string,
  ): void {
    throw new Error('TODO(reto): assertTransitionAllowed');
  }
}

// === ARCHIVO: api/src/application/orders/delete-order.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/order.errors';
import { OrderStorePort } from '../../domain/orders/order-store.port';

/**
 * Caso de uso de eliminación de órdenes.
 *
 * La existencia se comprueba antes de solicitar el borrado para devolver un
 * 404 explícito; la condición definitiva la evalúa el adaptador de
 * persistencia, de modo que un fallo del SDK nunca se convierte en éxito.
 */
export class DeleteOrderService {
  constructor(private readonly orderStore: OrderStorePort) {}

  async execute(orderId: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }
}

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { CreateOrderService } from '../application/orders/create-order.service';
import { CreateOrderInput } from '../application/orders/order-inputs';
import { Order } from '../domain/orders/order.model';
import { OrderError as OrderPersistenceError, OrderValidationError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { DynamoOrderStore } from '../infrastructure/dynamodb/dynamo-order.store';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    orderId: 'order-1',
    customerId: 'customer-1',
    customerName: 'Ada Lovelace',
    status: 'PENDING',
    currency: 'USD',
    lines: [
      {
        productId: 'product-1',
        description: 'Teclado mecánico',
        quantity: 2,
        unitPrice: 25,
        lineTotal: 50,
      },
    ],
    totalAmount: 50,
    version: 1,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function buildStoreDouble(): jest.Mocked<OrderStorePort> {
  return {
    create: jest.fn().mockResolvedValue(undefined),
    findAll: jest.fn().mockResolvedValue([]),
    findById: jest.fn().mockResolvedValue(null),
    update: jest.fn().mockResolvedValue(undefined),
    delete: jest.fn().mockResolvedValue(undefined),
  };
}

describe('DynamoOrderStore', () => {
  it('Persiste una orden nueva con escritura condicionada', async () => {
    const send = jest.fn().mockResolvedValue({});
    const client = { send } as unknown as DynamoDBDocumentClient;
    const store = new DynamoOrderStore(client, 'OrdersTable');
    const order = buildOrder();

    await store.put(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0];
    expect(command.input.TableName).toBe('OrdersTable');
    expect(command.input.Item).toMatchObject({
      pk: 'ORDER#order-1',
      sk: 'METADATA',
      orderId: 'order-1',
      version: 1,
    });
    expect(command.input.ConditionExpression).toContain('attribute_not_exists(pk)');
  });

  it('Traduce un fallo del SDK al persistir', async () => {
    const sdkError = new Error('DynamoDB service unavailable');
    const send = jest.fn().mockRejectedValue(sdkError);
    const client = { send } as unknown as DynamoDBDocumentClient;
    const store = new DynamoOrderStore(client, 'OrdersTable');

    let thrown: unknown;
    try {
      await store.put(buildOrder());
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(OrderPersistenceError);
    expect(thrown).not.toBe(sdkError);
  });
});

describe('CreateOrderService', () => {
  it('Crea una orden válida', async () => {
    const store = buildStoreDouble();
    const service = new CreateOrderService(
      store,
      () => 'order-fixed',
      () => new Date('2024-02-01T10:00:00.000Z'),
    );
    const input = {
      customerId: ' customer-1 ',
      customerName: ' Ada Lovelace ',
      currency: 'usd',
      lines: [
        { productId: 'product-1', description: 'Teclado', quantity: 2, unitPrice: 10.555 },
      ],
    } as CreateOrderInput;

    const order = await service.execute(input);

    expect(store.create).toHaveBeenCalledTimes(1);
    expect(store.create).toHaveBeenCalledWith(order);
    expect(order).toMatchObject({
      orderId: 'order-fixed',
      customerId: 'customer-1',
      customerName: 'Ada Lovelace',
      currency: 'USD',
      status: 'PENDING',
      version: 1,
      createdAt: '2024-02-01T10:00:00.000Z',
      updatedAt: '2024-02-01T10:00:00.000Z',
    });
    expect(order.lines[0]).toMatchObject({ quantity: 2, lineTotal: 21.11 });
    expect(order.totalAmount).toBe(21.11);
  });

  it.each([
    ['sin líneas', { customerId: 'c1', customerName: 'Ada', currency: 'USD', lines: [] }],
    [
      'con cantidad no positiva',
      {
        customerId: 'c1',
        customerName: 'Ada',
        currency: 'USD',
        lines: [{ productId: 'p1', description: 'Producto', quantity: 0, unitPrice: 10 }],
      },
    ],
  ])('Rechaza una orden inválida sin persistir: %s', async (_case, rawInput) => {
    const store = buildStoreDouble();
    const service = new CreateOrderService(store);

    await expect(service.execute(rawInput as CreateOrderInput)).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(store.create).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { Order } from '../domain/orders/order.model';
import { OrderNotFoundError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { ListOrdersService } from '../application/orders/list-orders.service';

const buildOrder = (overrides: Partial<Order> = {}): Order => ({
  orderId: 'order-1',
  customerId: 'customer-1',
  customerName: 'Cliente de Prueba',
  status: 'PENDING',
  currency: 'USD',
  lines: [
    {
      productId: 'product-1',
      description: 'Teclado',
      quantity: 1,
      unitPrice: 25,
      lineTotal: 25,
    },
  ],
  totalAmount: 25,
  version: 1,
  createdAt: '2026-01-01T10:00:00.000Z',
  updatedAt: '2026-01-01T10:00:00.000Z',
  ...overrides,
});

const buildStore = (overrides: Partial<OrderStorePort>): OrderStorePort => ({
  create: jest.fn().mockResolvedValue(undefined),
  findAll: jest.fn().mockResolvedValue([]),
  findById: jest.fn().mockResolvedValue(null),
  update: jest.fn().mockResolvedValue(undefined),
  delete: jest.fn().mockResolvedValue(undefined),
  ...overrides,
});

describe('ListOrdersService', () => {
  it('Lista las órdenes persistidas', async () => {
    const older = buildOrder({
      orderId: 'order-old',
      createdAt: '2026-01-01T10:00:00.000Z',
    });
    const newer = buildOrder({
      orderId: 'order-new',
      createdAt: '2026-02-01T10:00:00.000Z',
    });
    const findAll = jest.fn().mockResolvedValue([older, newer]);
    const service = new ListOrdersService(buildStore({ findAll }));

    await expect(service.execute()).resolves.toEqual([newer, older]);
    expect(findAll).toHaveBeenCalledTimes(1);

    const emptyService = new ListOrdersService(
      buildStore({ findAll: jest.fn().mockResolvedValue([]) }),
    );

    await expect(emptyService.execute()).resolves.toEqual([]);
  });

  it('Informa una orden inexistente', async () => {
    const existing = buildOrder({ orderId: 'order-1' });
    const findById = jest
      .fn()
      .mockResolvedValueOnce(existing)
      .mockResolvedValueOnce(null);
    const service = new ListOrdersService(buildStore({ findById }));

    await expect(service.getById('order-1')).resolves.toEqual(existing);
    await expect(service.getById('missing')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(findById).toHaveBeenNthCalledWith(2, 'missing');
  });
});

// === ARCHIVO: api/src/acceptance/f4.test.ts ===
import { Order } from '../domain/orders/order.model';
import { OrderValidationError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { UpdateOrderInput } from '../application/orders/order-inputs';
import { UpdateOrderService } from '../application/orders/update-order.service';

const NOW = new Date('2026-03-01T12:00:00.000Z');

const buildOrder = (overrides: Partial<Order> = {}): Order => ({
  orderId: 'order-1',
  customerId: 'customer-1',
  customerName: 'Cliente de Prueba',
  status: 'PENDING',
  currency: 'USD',
  lines: [
    {
      productId: 'product-1',
      description: 'Teclado',
      quantity: 1,
      unitPrice: 25,
      lineTotal: 25,
    },
  ],
  totalAmount: 25,
  version: 1,
  createdAt: '2026-01-01T10:00:00.000Z',
  updatedAt: '2026-01-01T10:00:00.000Z',
  ...overrides,
});

const buildStore = (overrides: Partial<OrderStorePort>): OrderStorePort => ({
  create: jest.fn().mockResolvedValue(undefined),
  findAll: jest.fn().mockResolvedValue([]),
  findById: jest.fn().mockResolvedValue(null),
  update: jest.fn().mockResolvedValue(undefined),
  delete: jest.fn().mockResolvedValue(undefined),
  ...overrides,
});

describe('UpdateOrderService', () => {
  it('Actualiza una orden existente con versión válida', async () => {
    const existing = buildOrder({ status: 'PENDING', version: 1 });
    const findById = jest.fn().mockResolvedValue(existing);
    const update = jest.fn().mockResolvedValue(undefined);
    const service = new UpdateOrderService(
      buildStore({ findById, update }),
      () => NOW,
    );
    const input = {
      customerName: 'Cliente Actualizado',
      status: 'CONFIRMED',
      currency: 'USD',
      lines: [
        {
          productId: 'product-1',
          description: 'Mouse',
          quantity: 2,
          unitPrice: 15.5,
        },
      ],
    } as unknown as UpdateOrderInput;

    const result = await service.execute('order-1', input, 1);

    expect(update).toHaveBeenCalledTimes(1);

    const [persisted, expectedVersion] = update.mock.calls[0] as [Order, number];

    expect(expectedVersion).toBe(1);
    expect(persisted).toMatchObject({
      orderId: 'order-1',
      customerId: 'customer-1',
      customerName: 'Cliente Actualizado',
      status: 'CONFIRMED',
      currency: 'USD',
      version: 2,
      totalAmount: 31,
      createdAt: existing.createdAt,
      updatedAt: NOW.toISOString(),
    });
    expect(persisted.lines).toEqual([
      {
        productId: 'product-1',
        description: 'Mouse',
        quantity: 2,
        unitPrice: 15.5,
        lineTotal: 31,
      },
    ]);
    expect(result).toEqual(persisted);
  });

  it('Rechaza una transición inválida sin escribir', async () => {
    const existing = buildOrder({ status: 'DELIVERED', version: 3 });
    const findById = jest.fn().mockResolvedValue(existing);
    const update = jest.fn().mockResolvedValue(undefined);
    const service = new UpdateOrderService(
      buildStore({ findById, update }),
      () => NOW,
    );
    const input = {
      customerName: 'Cliente de Prueba',
      status: 'PENDING',
      currency: 'USD',
      lines: [
        {
          productId: 'product-1',
          description: 'Teclado',
          quantity: 1,
          unitPrice: 25,
        },
      ],
    } as unknown as UpdateOrderInput;

    await expect(
      service.execute('order-1', input, 3),
    ).rejects.toBeInstanceOf(OrderValidationError);
    expect(update).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: api/src/acceptance/f5.test.ts ===
import { Order } from '../domain/orders/order.model';
import { OrderNotFoundError } from '../domain/orders/order.errors';
import { OrderStorePort } from '../domain/orders/order-store.port';
import { DeleteOrderService } from '../application/orders/delete-order.service';

const buildOrder = (overrides: Partial<Order> = {}): Order => ({
  orderId: 'order-1',
  customerId: 'customer-1',
  customerName: 'Cliente de Prueba',
  status: 'PENDING',
  currency: 'USD',
  lines: [
    {
      productId: 'product-1',
      description: 'Teclado',
      quantity: 1,
      unitPrice: 25,
      lineTotal: 25,
    },
  ],
  totalAmount: 25,
  version: 1,
  createdAt: '2026-01-01T10:00:00.000Z',
  updatedAt: '2026-01-01T10:00:00.000Z',
  ...overrides,
});

const buildStore = (overrides: Partial<OrderStorePort>): OrderStorePort => ({
  create: jest.fn().mockResolvedValue(undefined),
  findAll: jest.fn().mockResolvedValue([]),
  findById: jest.fn().mockResolvedValue(null),
  update: jest.fn().mockResolvedValue(undefined),
  delete: jest.fn().mockResolvedValue(undefined),
  ...overrides,
});

describe('DeleteOrderService', () => {
  it('Elimina una orden existente', async () => {
    const findById = jest.fn().mockResolvedValue(buildOrder());
    const deleteOrder = jest.fn().mockResolvedValue(undefined);
    const service = new DeleteOrderService(
      buildStore({ findById, delete: deleteOrder }),
    );

    await expect(service.execute('order-1')).resolves.toBeUndefined();
    expect(findById).toHaveBeenCalledWith('order-1');
    expect(deleteOrder).toHaveBeenCalledTimes(1);
    expect(deleteOrder).toHaveBeenCalledWith('order-1');
  });

  it('No elimina una orden inexistente', async () => {
    const findById = jest.fn().mockResolvedValue(null);
    const deleteOrder = jest.fn().mockResolvedValue(undefined);
    const service = new DeleteOrderService(
      buildStore({ findById, delete: deleteOrder }),
    );

    await expect(service.execute('missing')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(deleteOrder).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: api/src/interfaces/http/order-http.dto.ts ===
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

// === ARCHIVO: api/src/interfaces/http/order-exception.filter.ts ===
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { OrderConflictError, OrderError, OrderNotFoundError, OrderError as OrderPersistenceError, OrderValidationError } from '../../domain/orders/order.errors';
import { ErrorResponseDto } from './order-http.dto';

interface ResolvedHttpError {
  readonly status: number;
  readonly body: ErrorResponseDto;
}

const INTERNAL_ERROR_MESSAGE = 'Ocurrio un error interno al procesar la solicitud.';
const PERSISTENCE_ERROR_MESSAGE = 'No fue posible completar la operacion sobre las ordenes.';

/**
 * Traduce errores de dominio, persistencia y HTTP al contrato de error del API.
 * Los fallos internos se registran en el servidor sin exponer detalles al cliente.
 */
@Catch()
export class OrderExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(OrderExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();
    const resolved = this.resolve(exception);

    this.logFailure(exception, request, resolved);

    response.status(resolved.status).json(resolved.body);
  }

  private resolve(exception: unknown): ResolvedHttpError {
    if (exception instanceof OrderValidationError) {
      return this.fromDomainError(HttpStatus.BAD_REQUEST, exception);
    }

    if (exception instanceof OrderNotFoundError) {
      return this.fromDomainError(HttpStatus.NOT_FOUND, exception);
    }

    if (exception instanceof OrderConflictError) {
      return this.fromDomainError(HttpStatus.CONFLICT, exception);
    }

    if (exception instanceof OrderPersistenceError) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        body: buildErrorBody('ORDER_PERSISTENCE_ERROR', PERSISTENCE_ERROR_MESSAGE, []),
      };
    }

    if (exception instanceof OrderError) {
      return this.fromDomainError(HttpStatus.BAD_REQUEST, exception);
    }

    if (exception instanceof HttpException) {
      return this.fromHttpException(exception);
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      body: buildErrorBody('INTERNAL_ERROR', INTERNAL_ERROR_MESSAGE, []),
    };
  }

  private fromDomainError(status: number, error: OrderError): ResolvedHttpError {
    const details = Array.isArray(error.details) ? [...error.details] : [];
    return {
      status,
      body: buildErrorBody(error.code, error.message, details),
    };
  }

  private fromHttpException(exception: HttpException): ResolvedHttpError {
    const status = exception.getStatus();
    const raw: unknown = exception.getResponse();

    if (isContractError(raw)) {
      return {
        status,
        body: buildErrorBody(raw.code, raw.message, raw.details),
      };
    }

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      return {
        status,
        body: buildErrorBody(httpStatusToCode(status), INTERNAL_ERROR_MESSAGE, []),
      };
    }

    const message = extractHttpMessage(raw) ?? exception.message;
    return {
      status,
      body: buildErrorBody(httpStatusToCode(status), message, extractHttpDetails(raw)),
    };
  }

  private logFailure(
    exception: unknown,
    request: Request,
    resolved: ResolvedHttpError,
  ): void {
    const route = request.method + ' ' + (request.originalUrl ?? request.url);

    if (resolved.status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      this.logger.error(
        route + ' respondio ' + resolved.status + ' (' + resolved.body.code + ')',
        stack,
      );
      return;
    }

    this.logger.warn(
      route + ' respondio ' + resolved.status + ' (' + resolved.body.code + ')',
    );
  }
}

function isContractError(
  value: unknown,
): value is { code: string; message: string; details: string[] } {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    Array.isArray(candidate.details) &&
    candidate.details.every((detail) => typeof detail === 'string')
  );
}

function extractHttpMessage(raw: unknown): string | undefined {
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw;
  }

  if (raw && typeof raw === 'object') {
    const message = (raw as Record<string, unknown>).message;

    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }

    if (Array.isArray(message)) {
      const first = message.find(
        (item): item is string => typeof item === 'string' && item.trim().length > 0,
      );
      if (first) {
        return first;
      }
    }
  }

  return undefined;
}

function extractHttpDetails(raw: unknown): string[] {
  if (!raw || typeof raw !== 'object') {
    return [];
  }

  const message = (raw as Record<string, unknown>).message;
  if (!Array.isArray(message)) {
    return [];
  }

  return message.filter(
    (item): item is string => typeof item === 'string' && item.trim().length > 0,
  );
}

function httpStatusToCode(status: number): string {
  switch (status) {
    case HttpStatus.BAD_REQUEST:
      return 'BAD_REQUEST';
    case HttpStatus.UNAUTHORIZED:
      return 'UNAUTHORIZED';
    case HttpStatus.FORBIDDEN:
      return 'FORBIDDEN';
    case HttpStatus.NOT_FOUND:
      return 'NOT_FOUND';
    case HttpStatus.CONFLICT:
      return 'CONFLICT';
    case HttpStatus.UNPROCESSABLE_ENTITY:
      return 'UNPROCESSABLE_ENTITY';
    case HttpStatus.SERVICE_UNAVAILABLE:
      return 'SERVICE_UNAVAILABLE';
    default:
      return status >= HttpStatus.INTERNAL_SERVER_ERROR
        ? 'INTERNAL_ERROR'
        : 'HTTP_' + status;
  }
}

function buildErrorBody(
  code: string,
  message: string,
  details: readonly string[],
): ErrorResponseDto {
  return {
    code,
    message,
    details: [...details],
  } as ErrorResponseDto;
}

// === ARCHIVO: api/src/interfaces/http/orders.controller.ts ===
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

// === ARCHIVO: api/src/interfaces/http/health.controller.ts ===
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

// === ARCHIVO: api/src/orders/orders.module.ts ===
import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { CreateOrderService } from '../application/orders/create-order.service';
import { DeleteOrderService } from '../application/orders/delete-order.service';
import { ListOrdersService } from '../application/orders/list-orders.service';
import { UpdateOrderService } from '../application/orders/update-order.service';
import { loadDynamoDbConfig } from '../config/dynamodb.config';
import type { DynamoDbConfig } from '../config/dynamodb.config';
import type { OrderStorePort } from '../domain/orders/order-store.port';
import { DynamoOrderStore } from '../infrastructure/dynamodb/dynamo-order.store';
import type { DocumentClientLike } from '../infrastructure/dynamodb/dynamo-order.store';
import { DynamoDbClientProvider } from '../infrastructure/dynamodb/dynamodb-client.provider';
import { HealthController } from '../interfaces/http/health.controller';
import { OrderExceptionFilter } from '../interfaces/http/order-exception.filter';
import { OrdersController } from '../interfaces/http/orders.controller';

export const DYNAMODB_CONFIG = Symbol('DYNAMODB_CONFIG');
export const ORDER_STORE = Symbol('ORDER_STORE');

@Module({
  controllers: [HealthController, OrdersController],
  providers: [
    {
      provide: DYNAMODB_CONFIG,
      useFactory: (): DynamoDbConfig => loadDynamoDbConfig(process.env),
    },
    {
      provide: DynamoDbClientProvider,
      useFactory: (config: DynamoDbConfig): DynamoDbClientProvider =>
        new DynamoDbClientProvider(config),
      inject: [DYNAMODB_CONFIG],
    },
    {
      provide: DynamoOrderStore,
      useFactory: (
        clientProvider: DynamoDbClientProvider,
        config: DynamoDbConfig,
      ): DynamoOrderStore => {
        // Se difiere la creación del cliente AWS hasta el primer comando: el
        // arranque HTTP no necesita credenciales ni conectividad con DynamoDB.
        const lazyDocumentClient: DocumentClientLike = {
          send: (command: unknown): Promise<unknown> =>
            clientProvider.create().send(command as never),
        };
        return new DynamoOrderStore(lazyDocumentClient, config.tableName);
      },
      inject: [DynamoDbClientProvider, DYNAMODB_CONFIG],
    },
    {
      provide: ORDER_STORE,
      useExisting: DynamoOrderStore,
    },
    {
      provide: CreateOrderService,
      useFactory: (orderStore: OrderStorePort): CreateOrderService =>
        new CreateOrderService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: ListOrdersService,
      useFactory: (orderStore: OrderStorePort): ListOrdersService =>
        new ListOrdersService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: UpdateOrderService,
      useFactory: (orderStore: OrderStorePort): UpdateOrderService =>
        new UpdateOrderService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: DeleteOrderService,
      useFactory: (orderStore: OrderStorePort): DeleteOrderService =>
        new DeleteOrderService(orderStore),
      inject: [ORDER_STORE],
    },
    {
      provide: APP_FILTER,
      useClass: OrderExceptionFilter,
    },
  ],
  exports: [
    DYNAMODB_CONFIG,
    DynamoDbClientProvider,
    DynamoOrderStore,
    ORDER_STORE,
    CreateOrderService,
    ListOrdersService,
    UpdateOrderService,
    DeleteOrderService,
  ],
})
export class OrdersModule {}

// === ARCHIVO: api/src/app.module.ts ===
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

// === ARCHIVO: api/src/main.ts ===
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

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "react-router-dom": "7.18.7",
    "vitest": "4.0.18"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/domain/orders.ts ===
/**
 * Contratos compartidos por la interfaz de órdenes.
 *
 * Los nombres y tipos reproducen el contrato HTTP del backend para que los
 * formularios, los dobles de prueba y el adaptador trabajen sobre la misma
 * representación, sin transformar importes ni fechas en esta capa.
 */

/** Línea enviada al crear o actualizar una orden. */
export interface OrderLineRequest {
  productId: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

/** Datos necesarios para registrar una orden y sus líneas. */
export interface CreateOrderRequest {
  customerId: string;
  customerName: string;
  currency: string;
  lines: OrderLineRequest[];
}

/**
 * Datos modificables de una orden.
 *
 * version contiene la revisión que el cliente leyó previamente. El backend la
 * utiliza para detectar escrituras concurrentes y responder con HTTP 409.
 */
export interface UpdateOrderRequest {
  customerName: string;
  status: string;
  currency: string;
  lines: OrderLineRequest[];
  version: number;
}

/** Entrada del formulario de creación; mismo contrato que la petición HTTP. */
export type CreateOrderInput = CreateOrderRequest;

/** Entrada del formulario de edición; mismo contrato que la petición HTTP. */
export type UpdateOrderInput = UpdateOrderRequest;

/** Línea persistida, incluyendo el total calculado por el servidor. */
export interface OrderLine extends OrderLineRequest {
  lineTotal: number;
}

/** Representación completa de una orden devuelta por el servicio. */
export interface Order {
  orderId: string;
  customerId: string;
  customerName: string;
  status: string;
  currency: string;
  lines: OrderLine[];
  totalAmount: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

/** Cuerpo de error homogéneo para las respuestas no exitosas de la API. */
export interface ErrorResponse {
  code: string;
  message: string;
  details: string[];
}

/** Respuesta del endpoint de salud del servicio. */
export interface HealthResponse {
  status: string;
  service: string;
}

/**
 * Comprueba si un valor desconocido tiene la forma de un error de la API.
 * Resulta útil en los límites de infraestructura, donde la respuesta procede
 * de JSON y todavía no está tipada por TypeScript.
 */
export function isErrorResponse(value: unknown): value is ErrorResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    Array.isArray(candidate.details) &&
    candidate.details.every((detail) => typeof detail === 'string')
  );
}

// === ARCHIVO: client/src/application/orders-api.port.ts ===
import type {
  CreateOrderRequest,
  HealthResponse,
  Order,
  UpdateOrderRequest,
} from '../domain/orders';

/**
 * Puerto de acceso a las operaciones de órdenes.
 *
 * Los componentes de presentación dependen de esta abstracción y no de fetch,
 * de una URL concreta ni de detalles de DynamoDB. Una implementación HTTP puede
 * utilizarse en ejecución y un doble en memoria puede sustituirla en pruebas.
 *
 * Todas las operaciones rechazan su promesa cuando la API no puede completar
 * la solicitud. La implementación debe conservar el estado HTTP y el cuerpo
 * ErrorResponse para que la interfaz distinga un conflicto 409 de validaciones,
 * recursos inexistentes o fallos del servicio.
 */
export interface OrdersApiPort {
  /**
   * Registra una orden con todas sus líneas.
   *
   * Resuelve con la orden creada, incluido su identificador, versión e
   * importes calculados. Puede fallar por datos inválidos (400), conflicto
   * (409) o un error del servicio (500).
   */
  createOrder(request: CreateOrderRequest): Promise<Order>;

  /**
   * Obtiene las órdenes disponibles.
   *
   * Devuelve un arreglo vacío cuando no existen registros; no convierte esa
   * situación en un error.
   */
  listOrders(): Promise<Order[]>;

  /**
   * Recupera una orden por su identificador.
   *
   * Rechaza la operación cuando el recurso no existe (404) o el servicio no
   * puede atender la consulta.
   */
  getOrder(orderId: string): Promise<Order>;

  /**
   * Reemplaza los datos modificables de una orden existente.
   *
   * request.version debe corresponder a la revisión que se está editando. Un
   * conflicto de versión (409) obliga a recargar antes de reintentar.
   */
  updateOrder(orderId: string, request: UpdateOrderRequest): Promise<Order>;

  /**
   * Elimina una orden por su identificador.
   *
   * La promesa se resuelve sin valor cuando el backend responde 204. La
   * interfaz debe tratar por separado los errores 404 y 409.
   */
  deleteOrder(orderId: string): Promise<void>;

  /**
   * Consulta la disponibilidad del servicio sin exigir credenciales.
   *
   * Resuelve con HealthResponse cuando responde correctamente y rechaza la
   * promesa si el endpoint informa que el servicio no está disponible.
   */
  health(): Promise<HealthResponse>;
}

// === ARCHIVO: client/src/features/orders/CreateOrderForm.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  createContext,
  useContext,
  type ReactNode,
} from 'react';
import type { OrdersApiPort } from '../../application/orders-api.port';
import type {
  CreateOrderInput,
  HealthResponse,
  Order,
  UpdateOrderInput,
} from '../../domain/orders';

const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';

export const OrdersApiContext = createContext<OrdersApiPort | null>(null);

export interface OrdersApiProviderProps {
  api?: OrdersApiPort;
  port?: OrdersApiPort;
  value?: OrdersApiPort;
  children: ReactNode;
}

export function OrdersApiProvider({
  api,
  port,
  value,
  children,
}: OrdersApiProviderProps): JSX.Element {
  return (
    <OrdersApiContext.Provider value={api ?? port ?? value ?? null}>
      {children}
    </OrdersApiContext.Provider>
  );
}

export interface CreateOrderEvents {
  onCreated?: (order: Order) => void;
  onOrderCreated?: (order: Order) => void;
}

export const CreateOrderEventsContext = createContext<CreateOrderEvents>({});

class BrowserOrdersApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: string[];

  constructor(status: number, code: string, message: string, details: string[]) {
    super(message);
    this.name = 'BrowserOrdersApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

export function getOrdersErrorMessage(error: unknown): string {
  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  const record = asRecord(error);
  if (!record) {
    return 'Ocurrió un error inesperado.';
  }

  const response = asRecord(record.response);
  const responseData = response ? asRecord(response.data) : null;
  const directMessage = typeof record.message === 'string' ? record.message : '';
  const nestedMessage =
    responseData && typeof responseData.message === 'string'
      ? responseData.message
      : '';
  const message = directMessage.trim() || nestedMessage.trim();

  const rawDetails = Array.isArray(record.details)
    ? record.details
    : responseData && Array.isArray(responseData.details)
      ? responseData.details
      : [];
  const details = rawDetails.filter(
    (detail): detail is string => typeof detail === 'string' && detail.trim().length > 0,
  );

  if (message) {
    return details.length > 0 ? `${message} ${details.join(' ')}` : message;
  }

  return 'Ocurrió un error inesperado.';
}

function getErrorStatus(error: unknown): number | undefined {
  const record = asRecord(error);
  if (!record) {
    return undefined;
  }

  const directStatus = record.status ?? record.statusCode;
  if (typeof directStatus === 'number') {
    return directStatus;
  }

  const response = asRecord(record.response);
  if (response && typeof response.status === 'number') {
    return response.status;
  }

  return undefined;
}

export function isOrdersConflictError(error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status !== undefined) {
    return status === 409;
  }

  const record = asRecord(error);
  const code = record && typeof record.code === 'string' ? record.code : '';
  if (code === '409' || /conflict|conflicto/i.test(code)) {
    return true;
  }

  const message = getOrdersErrorMessage(error);
  return (
    /(^|\D)409(\D|$)/.test(message) ||
    /conflict|conflicto|concurrencia|version[^.]*(mismatch|no coincide|desactualizada)/i.test(
      message,
    )
  );
}

function resolveApiBaseUrl(): string {
  const configured = import.meta.env?.VITE_API_BASE_URL;
  const baseUrl =
    typeof configured === 'string' && configured.trim()
      ? configured.trim()
      : DEFAULT_API_BASE_URL;
  return baseUrl.replace(/\/+$/, '');
}

async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (init.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${resolveApiBaseUrl()}${path}`, {
    ...init,
    headers,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const errorPayload = asRecord(payload);
    const message =
      errorPayload && typeof errorPayload.message === 'string'
        ? errorPayload.message
        : `La solicitud falló con estado ${response.status}.`;
    const code =
      errorPayload && typeof errorPayload.code === 'string'
        ? errorPayload.code
        : `HTTP_${response.status}`;
    const details =
      errorPayload && Array.isArray(errorPayload.details)
        ? errorPayload.details.filter(
            (detail): detail is string => typeof detail === 'string',
          )
        : [];
    throw new BrowserOrdersApiError(response.status, code, message, details);
  }

  return payload as T;
}

export function createBrowserOrdersApi(): OrdersApiPort {
  return {
    createOrder(request: CreateOrderInput): Promise<Order> {
      return requestJson<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(request),
      });
    },
    listOrders(): Promise<Order[]> {
      return requestJson<Order[]>('/orders', { method: 'GET' });
    },
    getOrder(orderId: string): Promise<Order> {
      return requestJson<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'GET',
      });
    },
    updateOrder(orderId: string, request: UpdateOrderInput): Promise<Order> {
      return requestJson<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        body: JSON.stringify(request),
      });
    },
    async deleteOrder(orderId: string): Promise<void> {
      await requestJson<void>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'DELETE',
      });
    },
    health(): Promise<HealthResponse> {
      return requestJson<HealthResponse>('/health', { method: 'GET' });
    },
  };
}

const browserOrdersApi = createBrowserOrdersApi();

export function useOrdersApi(): OrdersApiPort {
  return useContext(OrdersApiContext) ?? browserOrdersApi;
}

export function CreateOrderForm(): JSX.Element {
  throw new Error('TODO(reto): CreateOrderForm');
}

// === ARCHIVO: client/src/features/orders/OrdersPage.tsx ===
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

// === ARCHIVO: client/src/features/orders/EditOrderForm.tsx ===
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

// === ARCHIVO: client/src/features/orders/DeleteOrderButton.tsx ===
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

// === ARCHIVO: client/src/infrastructure/runtime-config.ts ===
export const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';
export const API_BASE_URL_ENV_KEY = 'VITE_API_BASE_URL';

export interface RuntimeConfig {
  readonly apiBaseUrl: string;
  readonly ordersUrl: string;
  readonly healthUrl: string;
}

/**
 * Normaliza la URL pública de la API sin aceptar credenciales embebidas.
 * Una configuración inválida vuelve al valor local para que la aplicación
 * pueda arrancar y mostrar un error de conectividad recuperable.
 */
export function normalizeApiBaseUrl(rawValue: unknown): string {
  if (typeof rawValue !== 'string') {
    return DEFAULT_API_BASE_URL;
  }

  const candidate = rawValue.trim();
  if (!candidate) {
    return DEFAULT_API_BASE_URL;
  }

  if (candidate.startsWith('/') && !candidate.startsWith('//')) {
    return candidate.replace(/\/+$/, '') || DEFAULT_API_BASE_URL;
  }

  try {
    const url = new URL(candidate);
    const isHttp = url.protocol === 'http:' || url.protocol === 'https:';

    if (!isHttp || url.username.length > 0 || url.password.length > 0) {
      return DEFAULT_API_BASE_URL;
    }

    url.search = '';
    url.hash = '';

    return url.toString().replace(/\/+$/, '') || DEFAULT_API_BASE_URL;
  } catch {
    return DEFAULT_API_BASE_URL;
  }
}

export function joinApiUrl(baseUrl: string, path: string): string {
  const normalizedBase = normalizeApiBaseUrl(baseUrl);
  const candidatePath = path.trim();

  if (!candidatePath) {
    return normalizedBase;
  }

  return `${normalizedBase}/${candidatePath.replace(/^\/+/, '')}`;
}

export function createRuntimeConfig(rawBaseUrl?: unknown): RuntimeConfig {
  const apiBaseUrl = normalizeApiBaseUrl(rawBaseUrl);

  return Object.freeze({
    apiBaseUrl,
    ordersUrl: joinApiUrl(apiBaseUrl, '/orders'),
    healthUrl: joinApiUrl(apiBaseUrl, '/health'),
  });
}

// VITE_API_BASE_URL es configuración pública de navegador: nunca debe
// contener tokens, claves de AWS ni credenciales de ningún tipo.
export const runtimeConfig: RuntimeConfig = createRuntimeConfig(
  import.meta.env?.VITE_API_BASE_URL,
);

export function resolveApiUrl(
  path: string,
  baseUrl: string = runtimeConfig.apiBaseUrl,
): string {
  return joinApiUrl(baseUrl, path);
}

// === ARCHIVO: client/src/app/App.tsx ===
import type { ComponentType } from 'react';
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import type { OrdersApiPort } from '../application/orders-api.port';
import type {
  CreateOrderRequest,
  ErrorResponse,
  HealthResponse,
  Order,
  UpdateOrderRequest,
} from '../domain/orders';
import { OrdersApiProvider } from '../features/orders/CreateOrderForm';
import { OrdersPage } from '../features/orders/OrdersPage';
import {
  resolveApiUrl,
  runtimeConfig,
} from '../infrastructure/runtime-config';

class OrdersHttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: string[];

  constructor(status: number, payload: ErrorResponse) {
    super(payload.message);
    this.name = 'OrdersHttpError';
    this.status = status;
    this.code = payload.code;
    this.details = payload.details;
  }
}

function isErrorResponse(value: unknown): value is ErrorResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.code === 'string' &&
    typeof candidate.message === 'string' &&
    Array.isArray(candidate.details) &&
    candidate.details.every((detail) => typeof detail === 'string')
  );
}

function toErrorPayload(value: unknown, status: number): ErrorResponse {
  if (isErrorResponse(value)) {
    return value;
  }

  return {
    code: `HTTP_${status}`,
    message: `El servicio de órdenes respondió con estado ${status}.`,
    details: [],
  };
}

async function requestJson<T>(
  baseUrl: string,
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  if (init.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;

  try {
    response = await fetch(resolveApiUrl(path, baseUrl), {
      ...init,
      headers,
    });
  } catch {
    throw new OrdersHttpError(0, {
      code: 'NETWORK_ERROR',
      message: 'No fue posible comunicarse con el servicio de órdenes.',
      details: [],
    });
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const responseText = await response.text();
  let payload: unknown;

  if (responseText.trim().length > 0) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      payload = undefined;
    }
  }

  if (!response.ok) {
    throw new OrdersHttpError(
      response.status,
      toErrorPayload(payload, response.status),
    );
  }

  return payload as T;
}

/**
 * Adaptador HTTP del puerto de órdenes. Es el único punto de esta capa que
 * conoce las rutas remotas; los componentes trabajan exclusivamente con
 * OrdersApiPort y nunca con credenciales ni SDK de infraestructura.
 */
export function createOrdersHttpAdapter(
  baseUrl: string = runtimeConfig.apiBaseUrl,
): OrdersApiPort {
  function request<T>(path: string, init?: RequestInit): Promise<T> {
    return requestJson<T>(baseUrl, path, init);
  }

  return {
    createOrder(payload: CreateOrderRequest): Promise<Order> {
      return request<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },

    listOrders(): Promise<Order[]> {
      return request<Order[]>('/orders', { method: 'GET' });
    },

    getOrder(orderId: string): Promise<Order> {
      return request<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'GET',
      });
    },

    updateOrder(
      orderId: string,
      payload: UpdateOrderRequest,
    ): Promise<Order> {
      return request<Order>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    },

    deleteOrder(orderId: string): Promise<void> {
      return request<void>(`/orders/${encodeURIComponent(orderId)}`, {
        method: 'DELETE',
      });
    },

    health(): Promise<HealthResponse> {
      return request<HealthResponse>('/health', { method: 'GET' });
    },
  };
}

const ordersApi = createOrdersHttpAdapter();

export function App() {
  return (
    <BrowserRouter>
      <OrdersApiProvider api={ordersApi}>
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#f5f7fb',
            color: '#1c2738',
            fontFamily:
              'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          }}
        >
          <header
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              padding: '1.25rem 2rem',
              backgroundColor: '#ffffff',
              borderBottom: '1px solid #d9dee7',
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  color: '#52627a',
                  fontSize: '0.875rem',
                }}
              >
                Gestión comercial
              </p>
              <h1 style={{ margin: '0.25rem 0 0', fontSize: '1.5rem' }}>
                Órdenes
              </h1>
            </div>

            <nav aria-label="Navegación principal">
              <NavLink
                to="/orders"
                style={({ isActive }) => ({
                  display: 'inline-block',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '0.375rem',
                  color: isActive ? '#173f73' : '#45536a',
                  backgroundColor: isActive ? '#e8f0fb' : 'transparent',
                  fontWeight: isActive ? 700 : 500,
                  textDecoration: 'none',
                })}
              >
                Listado de órdenes
              </NavLink>
            </nav>
          </header>

          <main
            style={{
              width: '100%',
              maxWidth: '1120px',
              margin: '0 auto',
              padding: '2rem 1.25rem',
              boxSizing: 'border-box',
            }}
          >
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/orders" replace />}
              />
              <Route path="/orders" element={<OrdersPage />} />
              <Route
                path="*"
                element={<Navigate to="/orders" replace />}
              />
            </Routes>
          </main>
        </div>
      </OrdersApiProvider>
    </BrowserRouter>
  );
}

export default App;

// === ARCHIVO: infra/README.md ===
# Infraestructura de órdenes

Módulo raíz de Terraform para aprovisionar la tabla de órdenes y los recursos de acceso que necesita la API. El módulo usa **Terraform 1.10** y **AWS Provider 5.x**.

## Estructura

```text
.
├── environments/
│   └── dev/
│       └── terraform.tfvars   # Valores de entrada para el ambiente de desarrollo
├── modules/
│   ├── orders-api-access/     # Recursos y permisos de acceso para la API
│   └── orders-table/          # Tabla de órdenes y recursos asociados
├── main.tf                    # Composición de los módulos
├── outputs.tf                 # Salidas expuestas por la configuración raíz
├── providers.tf               # Configuración del proveedor de AWS
├── variables.tf               # Variables de entrada de la configuración raíz
└── versions.tf                # Restricciones de Terraform y proveedores
```

Cada módulo contiene sus propias variables, recursos y salidas. La configuración raíz conecta ambos módulos mediante sus entradas y salidas; no es necesario ejecutar Terraform dentro de los subdirectorios de `modules/`.

## Requisitos previos

- Terraform **1.10.x** instalado y disponible en el `PATH`.
- Credenciales de AWS configuradas mediante el mecanismo habitual del AWS CLI, variables de entorno o un perfil local.
- Permisos suficientes para consultar la identidad de AWS y administrar los recursos definidos por el módulo.
- Acceso de red al registro de proveedores de Terraform durante la inicialización.

Comprueba la instalación con:

```bash
terraform version
```

Si utilizas un perfil de AWS, expórtalo antes de ejecutar los comandos. Por ejemplo:

```bash
export AWS_PROFILE=nombre-del-perfil
```

En PowerShell:

```powershell
$env:AWS_PROFILE = "nombre-del-perfil"
```

No agregues claves de acceso, tokens ni otros secretos a `terraform.tfvars` ni a archivos versionados.

## Inicialización

Ejecuta todos los comandos desde la raíz del repositorio:

```bash
terraform init
```

Este comando descarga los proveedores requeridos y prepara los módulos locales. Si cambian las restricciones de proveedores o la configuración de módulos, vuelve a ejecutarlo.

## Validación local

Para revisar el formato de todos los archivos HCL:

```bash
terraform fmt -check -recursive
```

Si el comando reporta diferencias, aplica el formato automáticamente:

```bash
terraform fmt -recursive
```

Para validar la configuración sin conectarse a una cuenta de AWS, inicializa sin backend y ejecuta la validación:

```bash
terraform init -backend=false
terraform validate
```

La secuencia recomendada antes de proponer cambios es:

```bash
terraform fmt -check -recursive
terraform init -backend=false
terraform validate
```

`validate` comprueba la sintaxis y la consistencia interna de la configuración; no garantiza que las credenciales, los permisos o los valores del ambiente sean válidos.

## Plan para desarrollo

Con credenciales de AWS activas, genera un plan usando los valores del ambiente de desarrollo:

```bash
terraform init
terraform plan -var-file="environments/dev/terraform.tfvars"
```

Revisa especialmente:

- Los recursos que Terraform propone crear, modificar o eliminar.
- Los nombres y la región derivados de las variables.
- Las entradas requeridas por cada módulo.
- Las salidas que quedarán disponibles después del aprovisionamiento.

Para guardar el plan y aplicarlo posteriormente:

```bash
terraform plan \
  -var-file="environments/dev/terraform.tfvars" \
  -out="dev.tfplan"
```

El archivo de plan puede contener información sensible y no debe versionarse.

## Aplicación y limpieza

La aplicación crea recursos reales en AWS y puede generar costos:

```bash
terraform apply "dev.tfplan"
```

Si no guardaste un plan, también puedes aplicar directamente el archivo de variables:

```bash
terraform apply -var-file="environments/dev/terraform.tfvars"
```

Después de una aplicación exitosa, consulta las salidas declaradas:

```bash
terraform output
```

Cuando el ambiente ya no sea necesario, elimina los recursos administrados por esta configuración:

```bash
terraform destroy -var-file="environments/dev/terraform.tfvars"
```

Revisa el plan de destrucción antes de confirmarlo. No ejecutes `apply` ni `destroy` sobre ambientes compartidos sin verificar el workspace, la cuenta y la región activos.

## Configuración de variables

Los valores de desarrollo se encuentran en:

```text
environments/dev/terraform.tfvars
```

Las variables disponibles, sus tipos y sus valores predeterminados se documentan en `variables.tf` y en el `variables.tf` de cada módulo. Si necesitas otros valores para una ejecución puntual, puedes sobrescribirlos sin editar el archivo del ambiente:

```bash
terraform plan \
  -var-file="environments/dev/terraform.tfvars" \
  -var="nombre_variable=valor"
```

Utiliza nombres de variables realmente declarados por la configuración. Para agregar un nuevo ambiente, crea su propio archivo `.tfvars` y pásalo explícitamente con `-var-file`; no reutilices estado ni credenciales entre ambientes.

## Archivos generados localmente

La inicialización y la ejecución pueden crear artefactos como `.terraform/`, `.terraform.lock.hcl`, archivos de estado y planes guardados. Conserva el archivo de bloqueo de proveedores cuando forme parte de la reproducibilidad del proyecto. No versiones estados, planes ni directorios de trabajo local que puedan contener datos sensibles; configura el backend y las reglas de exclusión del repositorio según el flujo del equipo.

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
aws_region   = "us-east-1"
environment  = "dev"
project_name = "orders"
service_name = "orders-api"
name_prefix  = "orders-dev"

table_name          = "orders-dev"
orders_table_name   = "orders-dev"
dynamodb_table_name = "orders-dev"

api_role_name   = "orders-api-dev"
api_policy_name = "orders-api-dynamodb-dev"

tags = {
  Project     = "orders"
  Environment = "dev"
  ManagedBy   = "Terraform"
}

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/variables.tf ===
# Entradas raíz del componente de infraestructura.
# El módulo principal las combina con los módulos de tabla e identidad para
# mantener nombres, etiquetas y permisos coherentes entre entornos.

variable "environment" {
  description = "Entorno de despliegue. Se incorpora a los nombres físicos para evitar colisiones entre cuentas o etapas."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "test", "qa", "staging", "prod"], var.environment)
    error_message = "environment debe ser uno de: dev, test, qa, staging o prod."
  }
}

variable "service_name" {
  description = "Nombre lógico del servicio que consume la tabla de órdenes y recibe la política IAM de acceso."
  type        = string
  default     = "orders-api"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,38}[a-z0-9]$", var.service_name))
    error_message = "service_name debe tener entre 3 y 40 caracteres, comenzar con letra y contener solo minúsculas, números y guiones."
  }
}

variable "orders_table_name" {
  description = "Nombre base de la tabla de órdenes. El módulo de tabla antepone el entorno para construir su nombre físico."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,255}$", var.orders_table_name))
    error_message = "orders_table_name debe tener entre 3 y 255 caracteres y usar solo letras, números, puntos, guiones o guiones bajos."
  }
}

// === ARCHIVO: infra/modules/orders-table/variables.tf ===
# Entradas del módulo de persistencia. Los valores por defecto permiten
# utilizarlo en un entorno de laboratorio sin perder opciones de endurecimiento.

variable "environment" {
  description = "Entorno que forma parte del nombre físico y de las etiquetas obligatorias de la tabla."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "test", "qa", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, test, qa, staging o prod."
  }
}

variable "service_name" {
  description = "Servicio propietario de la tabla; se publica en las etiquetas para facilitar inventario y atribución de costos."
  type        = string
  default     = "orders-api"

  validation {
    condition     = length(trimspace(var.service_name)) > 0
    error_message = "service_name no puede estar vacío."
  }
}

variable "table_name" {
  description = "Nombre base de la tabla. El nombre definitivo se construye como <entorno>-<nombre-base>."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,200}$", var.table_name))
    error_message = "table_name debe tener entre 3 y 200 caracteres y contener únicamente caracteres válidos para DynamoDB."
  }
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de aplicación, entorno y gestión."
  type        = map(string)
  default     = {}
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperación a un punto en el tiempo para restaurar la tabla ante escrituras o borrados accidentales."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Impide eliminar la tabla mediante la API de DynamoDB. Puede desactivarse en entornos efímeros de práctica."
  type        = bool
  default     = false
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente. Si es null, se utiliza la clave administrada por AWS para DynamoDB."
  type        = string
  default     = null
}

// === ARCHIVO: infra/modules/orders-table/main.tf ===
# La tabla conserva el modelo de acceso de órdenes: pk identifica la partición,
# sk ordena los elementos y gsi1 permite las consultas secundarias del dominio.
# No se aprovisiona capacidad porque el tráfico del reto es variable y el modo
# bajo demanda evita planificación y costos de capacidad ociosa.

locals {
  physical_table_name = "${var.environment}-${var.table_name}"

  common_tags = merge(
    {
      Application = var.service_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Component   = "orders-table"
      DataDomain  = "orders"
    },
    var.tags
  )
}

resource "aws_dynamodb_table" "orders" {
  name         = local.physical_table_name
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "pk"
  range_key    = "sk"

  attribute {
    name = "pk"
    type = "S"
  }

  attribute {
    name = "sk"
    type = "S"
  }

  attribute {
    name = "gsi1pk"
    type = "S"
  }

  attribute {
    name = "gsi1sk"
    type = "S"
  }

  global_secondary_index {
    name            = "gsi1"
    hash_key        = "gsi1pk"
    range_key       = "gsi1sk"
    projection_type = "ALL"
  }

  server_side_encryption {
    enabled     = true
    kms_key_arn = var.kms_key_arn
  }

  point_in_time_recovery {
    enabled = var.point_in_time_recovery_enabled
  }

  deletion_protection_enabled = var.deletion_protection_enabled

  tags = local.common_tags
}

// === ARCHIVO: infra/modules/orders-table/outputs.tf ===
# Estos valores son el contrato público del módulo. El módulo raíz y el módulo
# de identidad los consumen para no reconstruir nombres ni construir ARN a mano.

output "table_name" {
  description = "Nombre físico definitivo de la tabla, incluido el prefijo de entorno. Debe utilizarse en las operaciones GetItem, PutItem, UpdateItem, DeleteItem y Query del servicio."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN completo de la tabla de órdenes. Se entrega al módulo IAM para limitar las acciones de lectura, consulta y escritura al recurso exacto, sin permisos sobre otras tablas de la cuenta."
  value       = aws_dynamodb_table.orders.arn
}

// === ARCHIVO: infra/modules/orders-api-access/variables.tf ===
# El módulo recibe únicamente la identidad de la tabla y metadatos de
# nomenclatura. No administra usuarios, claves de acceso ni credenciales.

variable "environment" {
  description = "Entorno incluido en el nombre y las etiquetas de la política IAM."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "test", "qa", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, test, qa, staging o prod."
  }
}

variable "service_name" {
  description = "Nombre del servicio consumidor que se asociará a la política en las etiquetas de propiedad."
  type        = string
  default     = "orders-api"

  validation {
    condition     = length(trimspace(var.service_name)) > 0
    error_message = "service_name no puede estar vacío."
  }
}

variable "table_name" {
  description = "Nombre físico de la tabla de órdenes, utilizado para documentar el alcance de la política."
  type        = string

  validation {
    condition     = length(trimspace(var.table_name)) >= 3
    error_message = "table_name debe contener el nombre físico válido de la tabla."
  }
}

variable "table_arn" {
  description = "ARN exacto de la tabla sobre la que se autorizan las operaciones de elementos y las consultas."
  type        = string

  validation {
    condition     = can(regex("^arn:aws[a-zA-Z-]*:dynamodb:[a-z0-9-]+:[0-9]{12}:table/.+", var.table_arn))
    error_message = "table_arn debe ser un ARN válido de una tabla DynamoDB."
  }
}

variable "index_names" {
  description = "Índices secundarios que pueden consultarse. Query se autoriza únicamente sobre estos índices y sobre la tabla base."
  type        = list(string)
  default     = ["gsi1"]

  validation {
    condition     = length(var.index_names) > 0 && alltrue([for name in var.index_names : can(regex("^[A-Za-z0-9_.-]+$", name))])
    error_message = "index_names debe contener al menos un nombre de índice válido."
  }
}

variable "policy_name" {
  description = "Nombre opcional de la política. Si se omite, se genera uno que incluye entorno, servicio y propósito."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales para la política IAM; se combinan con las etiquetas obligatorias del componente."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-api-access/main.tf ===
# La identidad sigue mínimo privilegio: Query puede usar la tabla y sus índices,
# mientras que las operaciones sobre elementos se limitan a la tabla de órdenes.
# No se concede Scan, acceso a otras tablas ni administración de la cuenta.

locals {
  generated_policy_name = "${var.environment}-${var.service_name}-orders-dynamodb-access"
  policy_name           = coalesce(var.policy_name, local.generated_policy_name)

  query_resources = concat(
    [var.table_arn],
    [for index_name in var.index_names : "${var.table_arn}/index/${index_name}"]
  )

  common_tags = merge(
    {
      Application = var.service_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Component   = "orders-api-access"
      DataDomain  = "orders"
    },
    var.tags
  )
}

data "aws_iam_policy_document" "orders_api_access" {
  statement {
    sid    = "QueryOrdersTableAndApprovedIndexes"
    effect = "Allow"

    actions = [
      "dynamodb:Query"
    ]

    resources = local.query_resources
  }

  statement {
    sid    = "ReadWriteOrderItemsInOrdersTable"
    effect = "Allow"

    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem"
    ]

    resources = [var.table_arn]
  }

  statement {
    sid    = "DescribeOrdersTable"
    effect = "Allow"

    actions = [
      "dynamodb:DescribeTable"
    ]

    resources = [var.table_arn]
  }
}

resource "aws_iam_policy" "orders_api_access" {
  name        = local.policy_name
  description = "Permite a ${var.service_name} consultar y modificar únicamente la tabla ${var.table_name} del entorno ${var.environment}."
  policy      = data.aws_iam_policy_document.orders_api_access.json

  tags = local.common_tags
}

// === ARCHIVO: infra/modules/orders-api-access/outputs.tf ===
output "policy_arn" {
  description = "ARN de la política IAM que autoriza a la API de órdenes a consultar y modificar exclusivamente la tabla DynamoDB y los índices declarados por este módulo. Puede asociarse a un rol de ejecución existente sin conceder permisos administrativos."
  value       = aws_iam_policy.orders_api_access.arn
}

output "policy_name" {
  description = "Nombre físico asignado a la política IAM. Resulta útil para localizarla en la consola, auditar sus asociaciones y construir referencias operativas sin duplicar la lógica de nomenclatura del módulo."
  value       = aws_iam_policy.orders_api_access.name
}

output "policy_id" {
  description = "Identificador estable que AWS asigna a la política IAM. Permite verificar su existencia y referenciarla en procesos de inventario o automatización posteriores al despliegue."
  value       = aws_iam_policy.orders_api_access.id
}

output "policy_path" {
  description = "Ruta IAM bajo la cual quedó registrada la política. Se expone para conservar la trazabilidad del recurso cuando la organización clasifica sus políticas por rutas jerárquicas."
  value       = aws_iam_policy.orders_api_access.path
}

// === ARCHIVO: infra/main.tf ===
# Composición raíz: una única instancia de la tabla y de la identidad IAM que
# consume el servicio. Las dependencias implícitas garantizan que la política
# se cree después de conocer el nombre y el ARN reales de la tabla.
locals {
  common_tags = {
    Application = var.service_name
    Environment = var.environment
    ManagedBy   = "Terraform"
  }
}

module "orders_table" {
  source = "./modules/orders-table"

  environment     = var.environment
  service_name    = var.service_name
  table_name      = var.orders_table_name
  tags            = local.common_tags
}

module "orders_api_access" {
  source = "./modules/orders-api-access"

  environment = var.environment
  service_name = var.service_name
  table_name   = module.orders_table.table_name
  table_arn    = module.orders_table.table_arn
  index_names  = ["gsi1"]
  tags         = local.common_tags
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
