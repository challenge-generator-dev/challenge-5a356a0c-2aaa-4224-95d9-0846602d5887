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