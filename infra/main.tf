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