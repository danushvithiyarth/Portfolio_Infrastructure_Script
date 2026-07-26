resource "aws_s3_bucket" "portfolio_bucket" {
  bucket = "portfolio.danushvithiyarth.in"

}

resource "aws_s3_bucket_versioning" "bucket_versioning" {
  bucket = aws_s3_bucket.portfolio_bucket.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_object" "portfolio_files" {
  for_each = {
    for file in fileset("${path.module}/portfolio-src", "**") :
    file => file
    if file != ".DS_Store"
  }

  bucket = aws_s3_bucket.portfolio_bucket.id

  key    = each.value
  source = "${path.module}/portfolio-src/${each.value}"

  etag = filemd5("${path.module}/portfolio-src/${each.value}")

  content_type = lookup({
    "index.html" = "text/html"
    "script.js"  = "application/javascript"
    "style.css"  = "text/css"
  }, each.value, "application/octet-stream")
}

resource "aws_s3_bucket_website_configuration" "portfolio_website" {
  bucket = aws_s3_bucket.portfolio_bucket.id

  index_document {
    suffix = "index.html"
  }

  error_document {
  key = "error.html"
  }
}

#Bucket Policy:

resource "aws_s3_bucket_policy" "allow_access_from_cloudFront" {
  bucket = aws_s3_bucket.portfolio_bucket.id
  policy = data.aws_iam_policy_document.allow_access_from_cloudFront.json
}

data "aws_iam_policy_document" "allow_access_from_cloudFront" {
  statement {
    sid    = "AllowCloudFrontServicePrincipal"
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    actions = [
      "s3:GetObject",
    ]

    resources = [
      "${aws_s3_bucket.portfolio_bucket.arn}/*",
    ]

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"

      values = [
        aws_cloudfront_distribution.portfolio_distribution.arn
      ]
    }
  }
} 
