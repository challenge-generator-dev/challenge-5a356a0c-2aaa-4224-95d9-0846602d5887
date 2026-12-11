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