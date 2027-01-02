# Remote state stored in Oracle Cloud Always Free Object Storage (S3-compatible API).
# All sensitive/environment values (bucket, namespace, region, keys) are injected
# at `terraform init` time via GitHub Actions Secrets — never hardcoded in Git.

terraform {
  backend "s3" {
    key                         = "portfolio/terraform.tfstate"
    skip_credentials_validation = true
    skip_region_validation      = true
    skip_metadata_api_check     = true
    skip_requesting_account_id  = true
    skip_s3_checksum            = true
    use_path_style              = true
  }
}
