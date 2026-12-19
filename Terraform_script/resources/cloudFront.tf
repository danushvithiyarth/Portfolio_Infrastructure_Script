resource "aws_cloudfront_origin_access_control" "portfolio_access_control" {
  name                              = "portfolio-oac"
  description                       = "OAC for portfolio S3 bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_distribution" "portfolio_distribution" {
  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"

  aliases = [
    "portfolio.danushvithiyarth.in"
  ]

  origin {
    domain_name              = aws_s3_bucket.portfolio_bucket.bucket_regional_domain_name
    origin_id                = "portfolio-s3-origin"
    origin_access_control_id = aws_cloudfront_origin_access_control.portfolio_access_control.id
  }

  default_cache_behavior {
    target_origin_id       = "portfolio-s3-origin"
    viewer_protocol_policy = "redirect-to-https"

    allowed_methods = ["GET", "HEAD"]

    cached_methods = ["GET", "HEAD"]

    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }
    }

    min_ttl     = 0
    default_ttl = 3600
    max_ttl     = 86400
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate.portfolio_domain.arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }

  price_class = "PriceClass_100"

}

action "aws_cloudfront_create_invalidation" "cache_invalidation" {
  config {
    distribution_id = aws_cloudfront_distribution.portfolio_distribution.id
    paths           = ["/*"]
  }
}

variable "deploy_id" {
  type    = string
  default = "initial"
}

resource "terraform_data" "cache-trigger" {
  input = var.deploy_id

  lifecycle {
    action_trigger {
      events  = [after_create, after_update]
      actions = [action.aws_cloudfront_create_invalidation.cache_invalidation]
    }
  }

  depends_on = [aws_s3_object.portfolio_files] # Replace with your S3 upload resource name
}


/*
AWS cli command to create invalidation

aws cloudfront create-invalidation \
  --distribution-id <cloudFront distribution ID> \
  --paths "/*"

*/
