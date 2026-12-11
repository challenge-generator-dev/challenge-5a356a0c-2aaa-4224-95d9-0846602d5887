# Implementación de operaciones CRUD de ordenes en DynamoDB

El sistema debe permitir la gestión de ordenes en DynamoDB a través de una interfaz de usuario construida con React. Las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) deben ser implementadas y la infraestructura debe ser versionada utilizando Terraform.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 20 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial del proyecto

**Objetivo:** Establecer el entorno de desarrollo y configurar la conexión a DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Configura el proyecto React y establece la conexión a DynamoDB.
- Verifica que la conexión a DynamoDB esté correctamente establecida.

**Entregable:** Proyecto React configurado con conexión a DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para versionar la infraestructura.

</details>

### Fase 2: Implementación de la creación de ordenes

**Objetivo:** Implementar la funcionalidad para crear nuevas ordenes en DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la funcionalidad para crear nuevas ordenes en DynamoDB.
- Verifica que las ordenes se creen correctamente en DynamoDB.

**Entregable:** Funcionalidad para crear nuevas ordenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza React para implementar la interfaz de usuario.

</details>

### Fase 3: Implementación de la lectura de ordenes

**Objetivo:** Implementar la funcionalidad para leer ordenes existentes en DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la funcionalidad para leer ordenes existentes en DynamoDB.
- Verifica que las ordenes se lean correctamente desde DynamoDB.

**Entregable:** Funcionalidad para leer ordenes existentes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza React para implementar la interfaz de usuario.

</details>

### Fase 4: Implementación de la actualización de ordenes

**Objetivo:** Implementar la funcionalidad para actualizar ordenes existentes en DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la funcionalidad para actualizar ordenes existentes en DynamoDB.
- Verifica que las ordenes se actualicen correctamente en DynamoDB.

**Entregable:** Funcionalidad para actualizar ordenes existentes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza React para implementar la interfaz de usuario.

</details>

### Fase 5: Implementación de la eliminación de ordenes

**Objetivo:** Implementar la funcionalidad para eliminar ordenes existentes en DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la funcionalidad para eliminar ordenes existentes en DynamoDB.
- Verifica que las ordenes se eliminen correctamente de DynamoDB.

**Entregable:** Funcionalidad para eliminar ordenes existentes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza React para implementar la interfaz de usuario.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se aplican en este reto?
- **paraQueSirve**: ¿Para qué sirve la gestión de ordenes en DynamoDB desde la interfaz?
- **comoSeUsa**: ¿Cómo se implementan las operaciones CRUD en DynamoDB desde la interfaz?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir durante la implementación de las operaciones CRUD?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de las operaciones CRUD en DynamoDB desde la interfaz?

## Criterios de Evaluacion

- Configuración inicial del proyecto con conexión a DynamoDB.
- Implementación de la creación de ordenes en DynamoDB.
- Implementación de la lectura de ordenes en DynamoDB.
- Implementación de la actualización de ordenes en DynamoDB.
- Implementación de la eliminación de ordenes en DynamoDB.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-api-access init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-api-access validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
