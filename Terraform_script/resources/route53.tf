resource "aws_route53_record" "cloudfront" {
  for_each = aws_cloudfront_distribution.portfolio_distribution.aliases
  zone_id  = data.aws_route53_zone.portfolio_record.zone_id
  name     = each.value
  type     = "A"

  alias {
    name                   = aws_cloudfront_distribution.portfolio_distribution.domain_name
    zone_id                = aws_cloudfront_distribution.portfolio_distribution.hosted_zone_id
    evaluate_target_health = false
  }
}

