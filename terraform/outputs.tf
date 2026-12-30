output "vcn_id" {
  description = "OCID of the portfolio VCN"
  value       = oci_core_vcn.portfolio_vcn.id
}

output "subnet_id" {
  description = "OCID of the portfolio subnet"
  value       = oci_core_subnet.portfolio_subnet.id
}

output "nsg_id" {
  description = "OCID of the default-deny Network Security Group"
  value       = oci_core_network_security_group.portfolio_nsg.id
}

output "target_compute_profile" {
  description = "Documented VPS sizing profile"
  value       = "${var.instance_shape} (${var.ocpus} OCPU ARM64, ${var.memory_in_gbs} GB RAM, Ubuntu 24.04)"
}
