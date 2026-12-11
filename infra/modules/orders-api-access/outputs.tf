output "policy_arn" {
  description = "ARN de la política IAM que autoriza a la API de órdenes a consultar y modificar exclusivamente la tabla DynamoDB y los índices declarados por este módulo. Puede asociarse a un rol de ejecución existente sin conceder permisos administrativos."
  value       = aws_iam_policy.orders_api_access.arn
}

output "policy_name" {
  description = "Nombre físico asignado a la política IAM. Resulta útil para localizarla en la consola, auditar sus asociaciones y construir referencias operativas sin duplicar la lógica de nomenclatura del módulo."
  value       = aws_iam_policy.orders_api_access.name
}

output "policy_id" {
  description = "Identificador estable que AWS asigna a la política IAM. Permite verificar su existencia y referenciarla en procesos de inventario o automatización posteriores al despliegue."
  value       = aws_iam_policy.orders_api_access.id
}

output "policy_path" {
  description = "Ruta IAM bajo la cual quedó registrada la política. Se expone para conservar la trazabilidad del recurso cuando la organización clasifica sus políticas por rutas jerárquicas."
  value       = aws_iam_policy.orders_api_access.path
}