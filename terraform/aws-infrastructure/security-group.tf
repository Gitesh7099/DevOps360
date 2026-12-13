resource "aws_security_group" "devops360" {
  name        = "devops360-sg"
  description = "Secure DevOps360 server with SSM access"
  vpc_id      = aws_vpc.devops360.id

  egress {
    description = "Allow outbound internet access"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "devops360-sg"
    Project     = "DevOps360"
    Environment = "Development"
    ManagedBy   = "Terraform"
  }
}
