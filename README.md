# AWS Portfolio Infrastructure with Terraform

## Project Overview

This project was created to deploy and manage my personal portfolio website using **AWS and Terraform Infrastructure as Code (IaC)**.

The goal of this project is to demonstrate how a static website can be deployed on AWS using a secure, scalable, and automated cloud infrastructure instead of manually configuring each resource through the AWS Management Console.

The infrastructure provisions and configures:

- Static website hosting using Amazon S3
- Content delivery using Amazon CloudFront
- Secure S3 access using CloudFront Origin Access Control (OAC)
- HTTPS configuration using AWS Certificate Manager (ACM)
- DNS management using Amazon Route 53
- Automated portfolio file uploads using Terraform
- S3 bucket versioning
- Secure S3 bucket policy allowing access only through CloudFront

The final portfolio website can be visited at:

**Website:** [https://portfolio.danushvithiyarth.in](https://portfolio.danushvithiyarth.in)

The entire AWS infrastructure is defined using Terraform, allowing the resources to be created, updated, and managed through Infrastructure as Code rather than manually configuring the infrastructure through the AWS Console.

---

## Key Highlights

| Feature | Description |
| --- | --- |
| **Infrastructure as Code** | AWS infrastructure provisioned and managed using Terraform |
| **Portfolio Website** | Personal portfolio website deployed using AWS cloud infrastructure |
| **Static Website Hosting** | Portfolio files hosted in Amazon S3 |
| **Content Delivery** | Amazon CloudFront used as the CDN and public entry point |
| **Security** | S3 bucket configured as a private origin with CloudFront Origin Access Control |
| **HTTPS** | AWS Certificate Manager provides SSL/TLS certificate for the custom domain |
| **DNS Management** | Amazon Route 53 manages ACM validation and CloudFront DNS routing |
| **File Management** | Terraform automatically uploads portfolio files from the application source directory |
| **Versioning** | S3 bucket versioning enabled to maintain object versions |
| **Multi-Region Configuration** | AWS provider configurations used for regional resources and ACM requirements |

---

## Architecture and Workflow

```text
                         User / Browser
                               |
                               | HTTPS
                               v
                 portfolio.danushvithiyarth.in
                               |
                               v
                         Amazon Route 53
                       Alias DNS Record
                               |
                               v
                     Amazon CloudFront
                    HTTPS + Custom Domain
                               |
                               | Origin Access Control
                               v
                          Amazon S3
                     Private S3 Bucket
                               |
                 +-------------+-------------+
                 |             |             |
                 v             v             v
             index.html    styles.css     main.js
```

### Infrastructure Workflow

1. Terraform creates the S3 bucket.
2. S3 bucket versioning is enabled.
3. Portfolio source files are uploaded to S3.
4. Appropriate content types are assigned to the uploaded files.
5. CloudFront Origin Access Control is created.
6. A CloudFront distribution is configured with the S3 bucket as its origin.
7. An S3 bucket policy allows CloudFront to retrieve objects using OAC.
8. An ACM certificate is requested for the custom portfolio domain.
9. Route 53 DNS validation records are created for the ACM certificate.
10. The validated ACM certificate is attached to CloudFront.
11. A Route 53 Alias record points the custom domain to the CloudFront distribution.
12. Users can access the portfolio securely over HTTPS.

---

## Security Architecture

The S3 bucket is configured as a **private origin** and is not directly exposed to the public internet.

CloudFront accesses the S3 bucket using **Origin Access Control (OAC)**.

The bucket policy grants the CloudFront service principal permission to perform:

```text
s3:GetObject
```

Access is restricted using the CloudFront distribution ARN as the `AWS:SourceArn` condition.

The resulting architecture is:

```text
Public Internet
       |
       v
   CloudFront
       |
       | OAC + SigV4
       v
 Private S3 Bucket
       |
       v
  Bucket Policy
```

This prevents users from directly accessing the S3 bucket and ensures that CloudFront acts as the controlled public entry point for the website.

---

## HTTPS and Custom Domain

The portfolio is accessible using a custom subdomain:

```text
portfolio.danushvithiyarth.in
```

AWS Certificate Manager (ACM) is used to provision the SSL/TLS certificate.

The certificate is validated using DNS validation through Route 53.

Because CloudFront requires ACM certificates to be provisioned in the `us-east-1` region, a separate AWS provider configuration is used for ACM.

```text
AWS Regional Resources
        |
        +-- eu-north-1

CloudFront ACM Certificate
        |
        +-- us-east-1
```

---

## Repository Structure

Expected infrastructure repository structure:

```text
Portfolio_Infrastructure_Script/
|
├── README.md
|
└── terraformscript/
    |
    ├── main.tf
    ├── providers.tf
    ├── variables.tf
    ├── outputs.tf
    ├── .gitignore
    |
    ├── resources/
    |   ├── s3.tf
    |   ├── cloudfront.tf
    |   ├── acm.tf
    |   └── route53.tf
    |
    └── portfolio-src/
        ├── index.html
        ├── css/
        |   └── styles.css
        ├── js/
        |   └── main.js
        └── assets/
            ├── favicon.svg
            ├── devops-topology.svg
            └── pipeline-flow.svg
```

Current portfolio source files in this workspace:

```text
Portfolio-website/
|
├── README.md
├── index.html
├── css/
|   └── styles.css
├── js/
|   └── main.js
└── assets/
    ├── favicon.svg
    ├── devops-topology.svg
    └── pipeline-flow.svg
```

### File and Directory Description

| File / Directory | Description |
| --- | --- |
| `README.md` | Project documentation |
| `terraformscript/` | Terraform infrastructure project |
| `main.tf` | Terraform backend and module configuration |
| `providers.tf` | AWS provider configurations |
| `variables.tf` | Terraform input variables |
| `outputs.tf` | Terraform output definitions |
| `resources/s3.tf` | S3 bucket, versioning, objects, and bucket policy |
| `resources/cloudfront.tf` | CloudFront distribution and Origin Access Control |
| `resources/acm.tf` | ACM certificate and DNS validation |
| `resources/route53.tf` | Route 53 DNS records |
| `portfolio-src/` | Static portfolio website source files |
| `index.html` | Main portfolio website page |
| `css/styles.css` | Portfolio website styling |
| `js/main.js` | Portfolio website interactions |
| `assets/` | Website icons and visual assets |
| `.gitignore` | Files excluded from Git version control |

---

## Tools and Technologies

| Category | Tools and Services |
| --- | --- |
| Infrastructure as Code | Terraform |
| Cloud Platform | Amazon Web Services (AWS) |
| Object Storage | Amazon S3 |
| CDN | Amazon CloudFront |
| Security | CloudFront Origin Access Control (OAC), S3 Bucket Policy |
| SSL/TLS | AWS Certificate Manager (ACM) |
| DNS | Amazon Route 53 |
| Frontend | HTML, CSS, JavaScript |
| Version Control | Git and GitHub |

---

## Deployment

### Prerequisites

Before deploying the infrastructure, make sure you have:

- Terraform installed
- AWS CLI installed
- AWS credentials configured
- An AWS account
- A Route 53 hosted zone for the parent domain

### 1. Clone the Repository

```bash
git clone https://github.com/danushvithiyarth/Portfolio_Infrastructure_Script.git
```

Navigate to the Terraform directory:

```bash
cd Portfolio_Infrastructure_Script/terraformscript
```

### 2. Initialize Terraform

```bash
terraform init
```

### 3. Format Terraform Configuration

```bash
terraform fmt -recursive
```

### 4. Validate the Configuration

```bash
terraform validate
```

### 5. Review the Infrastructure Plan

```bash
terraform plan
```

### 6. Deploy the Infrastructure

```bash
terraform apply
```

Review the proposed changes and confirm the deployment.

---

## Updating Portfolio Files

The portfolio source files are located inside:

```text
terraformscript/portfolio-src/
```

Example portfolio source structure:

```text
portfolio-src/
├── index.html
├── css/
|   └── styles.css
├── js/
|   └── main.js
└── assets/
    ├── favicon.svg
    ├── devops-topology.svg
    └── pipeline-flow.svg
```

Terraform can manage these files using `for_each`.

When a file is modified, Terraform uses the file checksum to detect the change:

```hcl
etag = filemd5("${path.module}/portfolio-src/${each.value}")
```

The updated file can then be deployed using:

```bash
terraform plan
terraform apply
```

Terraform automatically detects changes and updates the corresponding S3 object.

---

## Infrastructure Lifecycle

### Create Infrastructure

```bash
terraform apply
```

### Review Changes

```bash
terraform plan
```

### Validate Configuration

```bash
terraform validate
```

### Format Configuration

```bash
terraform fmt -recursive
```

### Destroy Infrastructure

```bash
terraform destroy
```

> **Warning:** `terraform destroy` removes the Terraform-managed AWS infrastructure. Always review the Terraform plan carefully before applying destructive changes.

---

## Outcome

This project provides a complete Infrastructure as Code implementation for deploying a secure static portfolio website on AWS.

The final solution includes:

- Terraform-managed AWS infrastructure
- Private S3 bucket for website files
- CloudFront CDN for content delivery
- CloudFront Origin Access Control for secure S3 access
- S3 bucket policy restricted to CloudFront
- HTTPS using AWS Certificate Manager
- Custom domain using Route 53
- Automated portfolio file management using Terraform
- S3 versioning for object management
- Multi-region AWS provider configuration

The project demonstrates practical experience with **AWS Cloud Infrastructure, Terraform, Infrastructure as Code, CloudFront, S3, Route 53, ACM, DNS, HTTPS, and cloud security**.

The deployed portfolio website is available at:

**Website:** [https://portfolio.danushvithiyarth.in](https://portfolio.danushvithiyarth.in)

---

## Future Improvements

Potential improvements for this project include:

- Implementing a CI/CD pipeline using GitHub Actions
- Automating Terraform validation and formatting
- Adding automated Terraform plan checks through pull requests
- Automating CloudFront cache invalidation after website updates
- Adding AWS monitoring and logging
- Introducing separate development and production environments
- Implementing Terraform state locking
- Adding automated infrastructure deployment on GitHub changes

---

## Contributors

**Danush Vithiyarth Jaiganesh** - DevOps Engineer
