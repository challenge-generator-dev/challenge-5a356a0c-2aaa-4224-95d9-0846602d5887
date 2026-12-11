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