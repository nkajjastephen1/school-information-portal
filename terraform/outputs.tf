
output "bucket_name" {
  description = "Name of the private S3 website bucket"
  value       = aws_s3_bucket.website.bucket
}

output "cloudfront_domain_name" {
  description = "CloudFront distribution domain name"
  value       = aws_cloudfront_distribution.website.domain_name
}

output "website_url" {
  description = "HTTPS URL of the School Information Portal"
  value       = "https://${aws_cloudfront_distribution.website.domain_name}"
}
