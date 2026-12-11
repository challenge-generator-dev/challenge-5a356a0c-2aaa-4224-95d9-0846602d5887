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