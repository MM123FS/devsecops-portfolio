# Default-deny VCN + Network Security Group for Oracle Cloud (Ampere A1, Ubuntu 24.04)
#
# NOTE: Scoped to network/firewall resources so you do not accidentally destroy
# or recreate an already-running VPS. Attach this NSG to your existing instance's
# VNIC in OCI Console (or import/add an oci_core_instance resource later).

resource "oci_core_vcn" "portfolio_vcn" {
  compartment_id = var.compartment_ocid
  cidr_blocks    = [var.vcn_cidr]
  display_name   = "portfolio-vcn"
  dns_label      = "portfoliovcn"
}

resource "oci_core_internet_gateway" "portfolio_igw" {
  compartment_id = var.compartment_ocid
  vcn_id         = oci_core_vcn.portfolio_vcn.id
  display_name   = "portfolio-igw"
  enabled        = true
}

resource "oci_core_route_table" "portfolio_rt" {
  compartment_id = var.compartment_ocid
  vcn_id         = oci_core_vcn.portfolio_vcn.id
  display_name   = "portfolio-rt"

  route_rules {
    destination       = "0.0.0.0/0"
    destination_type  = "CIDR_BLOCK"
    network_entity_id = oci_core_internet_gateway.portfolio_igw.id
  }
}

# Strict Network Security Group (default-deny inbound)
resource "oci_core_network_security_group" "portfolio_nsg" {
  compartment_id = var.compartment_ocid
  vcn_id         = oci_core_vcn.portfolio_vcn.id
  display_name   = "portfolio-default-deny-nsg"
}

# SSH (22/tcp) restricted strictly to admin_cidr (IP/32)
resource "oci_core_network_security_group_security_rule" "ingress_ssh" {
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "INGRESS"
  protocol                  = "6" # TCP
  source                    = var.admin_cidr
  source_type               = "CIDR_BLOCK"
  stateless                 = false
  description               = "Admin SSH access restricted to personal IP"

  tcp_options {
    destination_port_range {
      min = 22
      max = 22
    }
  }
}

# Optional HTTP (80/tcp) — disabled by default when using Cloudflare Tunnel
resource "oci_core_network_security_group_security_rule" "ingress_http" {
  count                     = var.enable_public_http ? 1 : 0
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "INGRESS"
  protocol                  = "6" # TCP
  source                    = "0.0.0.0/0"
  source_type               = "CIDR_BLOCK"
  stateless                 = false
  description               = "Public HTTP (only when not using Cloudflare Tunnel)"

  tcp_options {
    destination_port_range {
      min = 80
      max = 80
    }
  }
}

# Optional HTTPS (443/tcp) — disabled by default when using Cloudflare Tunnel
resource "oci_core_network_security_group_security_rule" "ingress_https" {
  count                     = var.enable_public_http ? 1 : 0
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "INGRESS"
  protocol                  = "6" # TCP
  source                    = "0.0.0.0/0"
  source_type               = "CIDR_BLOCK"
  stateless                 = false
  description               = "Public HTTPS (only when not using Cloudflare Tunnel)"

  tcp_options {
    destination_port_range {
      min = 443
      max = 443
    }
  }
}

# Outbound HTTPS (443/tcp) for OS updates, GHCR image pulls, and Cloudflare Tunnel
resource "oci_core_network_security_group_security_rule" "egress_https" {
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "EGRESS"
  protocol                  = "6" # TCP
  destination               = "0.0.0.0/0"
  destination_type          = "CIDR_BLOCK"
  stateless                 = false
  description               = "Outbound HTTPS for updates, image pulls, and Cloudflare Tunnel"

  tcp_options {
    destination_port_range {
      min = 443
      max = 443
    }
  }
}

# Outbound DNS (53/udp)
resource "oci_core_network_security_group_security_rule" "egress_dns" {
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "EGRESS"
  protocol                  = "17" # UDP
  destination               = "0.0.0.0/0"
  destination_type          = "CIDR_BLOCK"
  stateless                 = false
  description               = "Outbound DNS resolution"

  udp_options {
    destination_port_range {
      min = 53
      max = 53
    }
  }
}

# Outbound NTP (123/udp) for accurate SIEM/TLS timestamps
resource "oci_core_network_security_group_security_rule" "egress_ntp" {
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "EGRESS"
  protocol                  = "17" # UDP
  destination               = "0.0.0.0/0"
  destination_type          = "CIDR_BLOCK"
  stateless                 = false
  description               = "Outbound NTP time synchronization"

  udp_options {
    destination_port_range {
      min = 123
      max = 123
    }
  }
}

# Outbound HTTP (80/tcp) for apt package mirrors (Ubuntu 24.04)
resource "oci_core_network_security_group_security_rule" "egress_http" {
  network_security_group_id = oci_core_network_security_group.portfolio_nsg.id
  direction                 = "EGRESS"
  protocol                  = "6" # TCP
  destination               = "0.0.0.0/0"
  destination_type          = "CIDR_BLOCK"
  stateless                 = false
  description               = "Outbound HTTP for OS apt repositories"

  tcp_options {
    destination_port_range {
      min = 80
      max = 80
    }
  }
}

resource "oci_core_subnet" "portfolio_subnet" {
  compartment_id             = var.compartment_ocid
  vcn_id                     = oci_core_vcn.portfolio_vcn.id
  cidr_block                 = var.subnet_cidr
  display_name               = "portfolio-public-subnet"
  dns_label                  = "public"
  route_table_id             = oci_core_route_table.portfolio_rt.id
  prohibit_public_ip_on_vnic = false
}
