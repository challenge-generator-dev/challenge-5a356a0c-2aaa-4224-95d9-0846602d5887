# Estos valores son el contrato público del módulo. El módulo raíz y el módulo
# de identidad los consumen para no reconstruir nombres ni construir ARN a mano.

output "table_name" {
  description = "Nombre físico definitivo de la tabla, incluido el prefijo de entorno. Debe utilizarse en las operaciones GetItem, PutItem, UpdateItem, DeleteItem y Query del servicio."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN completo de la tabla de órdenes. Se entrega al módulo IAM para limitar las acciones de lectura, consulta y escritura al recurso exacto, sin permisos sobre otras tablas de la cuenta."
  value       = aws_dynamodb_table.orders.arn
}