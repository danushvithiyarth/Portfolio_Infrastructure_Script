terraform {
  backend "s3" {
    bucket = "danushvithiyarthjaiganesh"
    key    = "terraform-portfolio-setup/terraform.tfstate"
    region = "eu-north-1"
  }
}

provider "aws" {
  region = "eu-north-1"
}


module "module" {
  source = "./resources"

}