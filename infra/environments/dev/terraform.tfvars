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