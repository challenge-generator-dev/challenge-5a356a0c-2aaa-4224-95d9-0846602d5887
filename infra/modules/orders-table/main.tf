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