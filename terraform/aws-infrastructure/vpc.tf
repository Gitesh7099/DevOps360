resource "aws_vpc" "devops360" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name        = "devops360-vpc"
    Project     = "DevOps360"
    Environment = "Development"
    ManagedBy   = "Terraform"
  }
}
