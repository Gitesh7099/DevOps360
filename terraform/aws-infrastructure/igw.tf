resource "aws_internet_gateway" "devops360" {
  vpc_id = aws_vpc.devops360.id

  tags = {
    Name        = "devops360-igw"
    Project     = "DevOps360"
    Environment = "Development"
    ManagedBy   = "Terraform"
  }
}
