variable "aws_region" {
  description = "AWS region for hosting the application"
  type        = string
  default     = "eu-west-1"
}

variable "aws_profile" {
  description = "AWS CLI profile used for local development"
  type        = string
  default     = "school-system"
}

variable "bucket_name" {
  description = "Globally unique S3 bucket name"
  type        = string
  default     = "nkajja-school-information-portal-2026"
}