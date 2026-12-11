# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | Persistir ordenes en DynamoDB desde la interfaz |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / NestJS 10 con AWS SDK for JavaScript v3 |
| Patron arquitectonico | Arquitectura hexagonal modular: dominio y puertos en el núcleo, casos de uso por operación, adaptador DynamoDB en infraestructura y controlador HTTP delgado en la capa de entrada |
| Tiempo estimado | 20 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @nestjs/common 10.4.22
- @nestjs/config 4.0.4
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- @types/supertest 7.2.1
- class-transformer 0.5.1
- class-validator 0.15.1
- express 5.3.0
- reflect-metadata 0.2.2
- rxjs 7.8.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial del proyecto**: Proyecto React configurado con conexión a DynamoDB.
- **Fase 2 — Implementación de la creación de ordenes**: Funcionalidad para crear nuevas ordenes en DynamoDB.
- **Fase 3 — Implementación de la lectura de ordenes**: Funcionalidad para leer ordenes existentes en DynamoDB.
- **Fase 4 — Implementación de la actualización de ordenes**: Funcionalidad para actualizar ordenes existentes en DynamoDB.
- **Fase 5 — Implementación de la eliminación de ordenes**: Funcionalidad para eliminar ordenes existentes en DynamoDB.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/application/orders/create-order.service.ts` — La pieza p3 (Validación de entradas y orquestación del caso de uso de creación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/orders/list-orders.service.ts` — La pieza p5 (Consultas de órdenes y semántica de recurso inexistente, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/orders/update-order.service.ts` — La pieza p7 (Reglas de actualización y concurrencia optimista, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/orders/delete-order.service.ts` — La pieza p9 (Borrado condicionado y reglas de existencia, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/CreateOrderForm.tsx` — La pieza p4 (Formularios React y manejo de estados de envío, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/OrdersPage.tsx` — La pieza p6 (Carga de datos y estados de interfaz en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/EditOrderForm.tsx` — La pieza p8 (Edición en React y recuperación ante conflictos, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/DeleteOrderButton.tsx` — La pieza p10 (Confirmación de acciones destructivas y consistencia de la vista, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial del proyecto | Configuración segura y ciclo de vida del cliente DynamoDB | — | Con región y tabla válidas, el servidor obtiene un cliente DynamoDB reutilizable sin crear una instancia por solicitud.; La configuración ausente o inválida detiene el arranque con un error que identifica el dato incorrecto.; La interfaz no contiene credenciales AWS y la infraestructura versionada con Terraform define la tabla y sus proveedores. | — | — |
| f2 — Implementación de la creación de ordenes | Persistencia en DynamoDB y traducción de errores del SDK | — | Una orden válida enviada desde el formulario se persiste en DynamoDB y produce una confirmación con su identificador.; Las entradas inválidas o los fallos de persistencia no muestran éxito ni provocan escrituras parciales.; La creación utiliza una escritura condicionada para no sobrescribir una orden con el mismo identificador. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de la creación de ordenes | Validación de entradas y orquestación del caso de uso de creación | `api/src/application/orders/create-order.service.ts:CreateOrderService` | Una orden válida enviada desde el formulario se persiste en DynamoDB y produce una confirmación con su identificador.; Las entradas inválidas o los fallos de persistencia no muestran éxito ni provocan escrituras parciales.; La creación utiliza una escritura condicionada para no sobrescribir una orden con el mismo identificador. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de la creación de ordenes | Formularios React y manejo de estados de envío | `client/src/features/orders/CreateOrderForm.tsx:CreateOrderForm` | Una orden válida enviada desde el formulario se persiste en DynamoDB y produce una confirmación con su identificador.; Las entradas inválidas o los fallos de persistencia no muestran éxito ni provocan escrituras parciales.; La creación utiliza una escritura condicionada para no sobrescribir una orden con el mismo identificador. | — | — |
| f3 — Implementación de la lectura de ordenes | Consultas de órdenes y semántica de recurso inexistente | `api/src/application/orders/list-orders.service.ts:ListOrdersService` | La interfaz presenta las órdenes recuperadas y distingue los estados de carga, vacío y error.; Una lectura fallida ofrece reintento y una orden inexistente se informa sin devolver datos parciales. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Implementación de la lectura de ordenes | Carga de datos y estados de interfaz en React | `client/src/features/orders/OrdersPage.tsx:OrdersPage` | La interfaz presenta las órdenes recuperadas y distingue los estados de carga, vacío y error.; Una lectura fallida ofrece reintento y una orden inexistente se informa sin devolver datos parciales. | — | — |
| f4 — Implementación de la actualización de ordenes | Reglas de actualización y concurrencia optimista | `api/src/application/orders/update-order.service.ts:UpdateOrderService` | Un cambio válido realizado desde la interfaz actualiza la orden y muestra los valores persistidos.; Las transiciones inválidas o los conflictos de actualización no producen escrituras ni confirmaciones falsas. | `api/src/acceptance/f4.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |
| f4 — Implementación de la actualización de ordenes | Edición en React y recuperación ante conflictos | `client/src/features/orders/EditOrderForm.tsx:EditOrderForm` | Un cambio válido realizado desde la interfaz actualiza la orden y muestra los valores persistidos.; Las transiciones inválidas o los conflictos de actualización no producen escrituras ni confirmaciones falsas. | — | — |
| f5 — Implementación de la eliminación de ordenes | Borrado condicionado y reglas de existencia | `api/src/application/orders/delete-order.service.ts:DeleteOrderService` | La eliminación exige confirmación, borra la orden en DynamoDB y la retira de la vista solo después del éxito.; Si la orden no existe o la persistencia falla, la interfaz no muestra una eliminación exitosa ni elimina localmente el registro. | `api/src/acceptance/f5.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f5.test.ts` |
| f5 — Implementación de la eliminación de ordenes | Confirmación de acciones destructivas y consistencia de la vista | `client/src/features/orders/DeleteOrderButton.tsx:DeleteOrderButton` | La eliminación exige confirmación, borra la orden en DynamoDB y la retira de la vista solo después del éxito.; Si la orden no existe o la persistencia falla, la interfaz no muestra una eliminación exitosa ni elimina localmente el registro. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### Archivos corruptos (1) — arreglá esto primero

El contenido de estos archivos no corresponde a su extension. Regeneralos completos:

- [ ] `api/tsconfig.json` — El contenido no corresponde a un archivo json. Hay que regenerarlo completo.

### 1. Archivos que la arquitectura declara (1 de 42)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `api/src/acceptance/f1.test.ts`

### Presentes (53)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/config/dynamodb.config.ts`
- `api/src/domain/orders/order.model.ts`
- `api/src/domain/orders/order-store.port.ts`
- `api/src/domain/orders/order.errors.ts`
- `api/src/application/orders/order-inputs.ts`
- `api/src/infrastructure/dynamodb/dynamodb-client.provider.ts`
- `api/src/infrastructure/dynamodb/dynamo-order.store.ts`
- `api/src/application/orders/create-order.service.ts`
- `api/src/application/orders/list-orders.service.ts`
- `api/src/application/orders/update-order.service.ts`
- `api/src/application/orders/delete-order.service.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/acceptance/f4.test.ts`
- `api/src/acceptance/f5.test.ts`
- `api/src/interfaces/http/order-http.dto.ts`
- `api/src/interfaces/http/order-exception.filter.ts`
- `api/src/interfaces/http/orders.controller.ts`
- `api/src/interfaces/http/health.controller.ts`
- `api/src/orders/orders.module.ts`
- `api/src/app.module.ts`
- `api/src/main.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/domain/orders.ts`
- `client/src/application/orders-api.port.ts`
- `client/src/features/orders/CreateOrderForm.tsx`
- `client/src/features/orders/OrdersPage.tsx`
- `client/src/features/orders/EditOrderForm.tsx`
- `client/src/features/orders/DeleteOrderButton.tsx`
- `client/src/infrastructure/runtime-config.ts`
- `client/src/app/App.tsx`
- `infra/README.md`
- `infra/environments/dev/terraform.tfvars`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/variables.tf`
- `infra/modules/orders-table/variables.tf`
- `infra/modules/orders-table/main.tf`
- `infra/modules/orders-table/outputs.tf`
- `infra/modules/orders-api-access/variables.tf`
- `infra/modules/orders-api-access/main.tf`
- `infra/modules/orders-api-access/outputs.tf`
- `infra/main.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src/config` (presente)
- `api/src/domain/orders` (presente)
- `api/src/application/orders` (presente)
- `api/src/infrastructure/dynamodb` (presente)
- `api/src/interfaces/http` (presente)
- `api/src/orders` (presente)
- `client` (presente)
- `client/src/app` (presente)
- `client/src/domain` (presente)
- `client/src/application` (presente)
- `client/src/infrastructure` (presente)
- `client/src/features/orders` (presente)
- `infra` (presente)
- `infra/.` (ausente)
- `infra/modules/orders-table` (presente)
- `infra/modules/orders-api-access` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal modular: dominio y puertos en el núcleo, casos de uso por operación, adaptador DynamoDB en infraestructura y controlador HTTP delgado en la capa de entrada**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB desde la interfaz
- Mision: Gestionar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
