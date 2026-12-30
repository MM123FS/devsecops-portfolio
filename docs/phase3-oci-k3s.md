# Phase 3 Runbook — Oracle Cloud Ampere A1 (`ARM64`) + `k3s`

Target VPS profile:
- **Provider:** Oracle Cloud Infrastructure (OCI Always Free)
- **Shape:** `VM.Standard.A1.Flex` (**2 OCPUs ARM64 / `aarch64`**, **12 GB RAM**)
- **OS:** Ubuntu 24.04 LTS

> **Privacy Rule:** Never commit your VPS public IP, OCI OCIDs, API fingerprints, or SSH private keys to this public repository. Keep real values in `terraform/terraform.tfvars` (gitignored).

---

## 1. Critical ARM64 Architecture Note
Oracle Ampere A1 runs on **`linux/arm64`**, while default GitHub Actions `ubuntu-latest` runners are **`linux/amd64`**.
An `amd64` image will crash on your VPS with `exec format error`.

Two clean ways to handle this:
- **Build directly on the VPS (simplest for testing):**
  ```bash
  git clone https://github.com/MM123FS/devsecops-portfolio.git
  cd devsecops-portfolio
  docker build -f docker/Dockerfile -t ghcr.io/mm123fs/devsecops-portfolio:1.0.0 .
  ```
- **Multi-arch build via `docker buildx` (recommended for CI/CD):** Build `--platform linux/amd64,linux/arm64` and push to GHCR.

---

## 2. Oracle Cloud Ubuntu 24.04 Dual-Firewall Gotcha
OCI Ubuntu images enforce **two** firewalls:
1. **Cloud Layer (OCI NSG / Security List):** Configured by `terraform/network.tf`.
   - Default-deny inbound.
   - SSH (`22/tcp`) allowed **only** from `var.admin_cidr` (`YOUR_IP/32`).
   - Keep `enable_public_http = false` when using **Cloudflare Tunnel** (Phase 5) so ports `80`/`443` never open to `0.0.0.0/0`.
   - Never expose `6443` (k3s API), `1514`/`1515` (Wazuh agent), or `55000` (Wazuh API) publicly.
2. **OS Layer (Ubuntu `iptables`):** Oracle's Ubuntu image ships with strict `REJECT` rules in `iptables`. Confirm with `sudo iptables -L INPUT -n --line-numbers` and allow port `80/tcp` above the `REJECT` rule for direct `http://<VPS_PUBLIC_IP>` access:
   ```bash
   sudo iptables -L INPUT -n --line-numbers
   sudo iptables -I INPUT <LINE_BEFORE_REJECT> -m state --state NEW -p tcp --dport 80 -j ACCEPT
   sudo netfilter-persistent save
   ```

---

## 3. Install Hardened `k3s` on Ubuntu 24.04 ARM64
```bash
curl -sfL https://get.k3s.io | sh -s - \
  --disable servicelb \
  --write-kubeconfig-mode 600
```
Why these flags?
- `--disable servicelb`: Prevents exposing unneeded host ports for `LoadBalancer` services (`ClusterIP` + Traefik Ingress only).
- `--write-kubeconfig-mode 600`: Restricts cluster admin credentials to `root` only (never world-readable `644`).

Verify the node is `Ready`:
```bash
sudo k3s kubectl get nodes -o wide
```

---

## 4. Import Local ARM64 Image (if not pulling from GHCR yet)
```bash
docker save ghcr.io/mm123fs/devsecops-portfolio:1.0.0 | sudo k3s ctr images import -
```

---

## 5. Deploy Hardened Manifests & Access via VPS Public IP
`k8s/ingress.yaml` omits a fixed `host:` filter so Traefik serves requests sent directly to `http://<VPS_PUBLIC_IP>`:
```bash
sudo k3s kubectl apply -k k8s/
sudo k3s kubectl -n portfolio get pods,svc,ingress,networkpolicy
```

Test from your browser or terminal using your VPS public IP:
```bash
curl -i http://<VPS_PUBLIC_IP>/healthz
```

> Later, when you attach a custom domain + Cloudflare Tunnel (Phase 5), add `host: yourdomain.com` back to `k8s/ingress.yaml` and set `enable_public_http = false` in `terraform/terraform.tfvars`.

---

## 6. Validate Terraform Formatting & Configuration
```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your real OCIDs and YOUR_HOME_PUBLIC_IP/32
terraform init
terraform fmt -check
terraform validate
terraform plan
```
