variable "tenancy_ocid" {
  description = "OCI tenancy OCID (set in local terraform.tfvars, never commit)"
  type        = string
}

variable "user_ocid" {
  description = "OCI user OCID (set in local terraform.tfvars, never commit)"
  type        = string
}

variable "fingerprint" {
  description = "OCI API key fingerprint"
  type        = string
}

variable "private_key_path" {
  description = "Path to local OCI API private key (.pem)"
  type        = string
}

variable "region" {
  description = "OCI region (e.g., eu-marseille-1, eu-paris-1, eu-frankfurt-1)"
  type        = string
}

variable "compartment_ocid" {
  description = "Target OCI compartment OCID"
  type        = string
}

variable "vcn_cidr" {
  description = "CIDR block for the portfolio VCN"
  type        = string
  default     = "10.0.0.0/16"
}

variable "subnet_cidr" {
  description = "CIDR block for the public subnet"
  type        = string
  default     = "10.0.1.0/24"
}

variable "admin_cidr" {
  description = "Your personal IP/32 allowed for SSH administration (never use 0.0.0.0/0)"
  type        = string

  validation {
    condition     = var.admin_cidr != "0.0.0.0/0"
    error_message = "Refusing to open SSH (port 22) to 0.0.0.0/0. Restrict admin_cidr to your IP/32."
  }
}

variable "enable_public_http" {
  description = "Open TCP 80/443 for direct VPS public IP access (set false when switching to Cloudflare Tunnel)"
  type        = bool
  default     = true
}

# Reference sizing for Oracle Cloud Always Free Ampere A1 (ARM64)
variable "instance_shape" {
  description = "OCI compute shape"
  type        = string
  default     = "VM.Standard.A1.Flex"
}

variable "ocpus" {
  description = "Number of OCPUs (Ampere A1 ARM64)"
  type        = number
  default     = 2
}

variable "memory_in_gbs" {
  description = "RAM in GB"
  type        = number
  default     = 12
}
