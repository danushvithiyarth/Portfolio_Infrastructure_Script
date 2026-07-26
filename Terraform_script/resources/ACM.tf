resource "aws_acm_certificate" "portfolio_domain" {
  provider = aws.us_east_1

  domain_name       = "portfolio.danushvithiyarth.in"
  validation_method = "DNS"
}

data "aws_route53_zone" "portfolio_record" {
  name         = "danushvithiyarth.in"
  private_zone = false
}

resource "aws_route53_record" "portfolio_record" {
  for_each = {
    for dvo in aws_acm_certificate.portfolio_domain.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  allow_overwrite = true
  name            = each.value.name
  records         = [each.value.record]
  ttl             = 60
  type            = each.value.type
  zone_id         = data.aws_route53_zone.portfolio_record.zone_id
}

resource "aws_acm_certificate_validation" "example" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.portfolio_domain.arn
  validation_record_fqdns = [for record in aws_route53_record.portfolio_record : record.fqdn]
}

