resource "aws_subnet" "public" {
  vpc_id                  = aws_vpc.devops360.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "ap-southeast-2a"
  map_public_ip_on_launch = true

  tags = {
    Name        = "devops360-public-subnet"
    Project     = "DevOps360"
    Environment = "Development"
    ManagedBy   = "Terraform"
  }
}
