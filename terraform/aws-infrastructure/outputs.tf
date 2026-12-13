output "vpc_id" {
  value = aws_vpc.devops360.id
}

output "public_subnet_id" {
  value = aws_subnet.public.id
}

output "instance_id" {
  value = aws_instance.devops360.id
}

output "public_ip" {
  value = aws_instance.devops360.public_ip
}

output "private_ip" {
  value = aws_instance.devops360.private_ip
}

output "ssm_connection_command" {
  value = "aws ssm start-session --target ${aws_instance.devops360.id} --region ap-southeast-2"
}
