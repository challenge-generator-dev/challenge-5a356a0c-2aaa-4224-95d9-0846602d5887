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