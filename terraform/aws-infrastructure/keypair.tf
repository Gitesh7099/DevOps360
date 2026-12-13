resource "aws_key_pair" "devops360" {
  key_name   = "devops360-key"
  public_key = file(pathexpand(var.public_key_path))

  tags = {
    Project   = "DevOps360"
    ManagedBy = "Terraform"
  }
}
