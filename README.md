# Mohammed Mouhssine — DevSecOps Portfolio Lab

[![DevSecOps Security & Build Pipeline](https://github.com/MM123FS/devsecops-portfolio/actions/workflows/devsecops.yml/badge.svg)](https://github.com/MM123FS/devsecops-portfolio/actions/workflows/devsecops.yml)

Self-hosted personal portfolio designed and operated as a production-like DevSecOps laboratory.

## Repository Structure

```text
portfolio/
├── app/                   # Phase 1: React + Vite bilingual portfolio (compiles to static assets)
├── docker/                # Phase 2: Multi-stage hardened non-root Nginx container + compose.yaml
├── k8s/                   # Phase 3: Hardened k3s manifests (PSA restricted, NetworkPolicy, non-root)
├── terraform/             # Phase 3: Oracle Cloud (Ampere A1) VCN + default-deny NSG IaC
├── .github/workflows/     # Phase 4: DevSecOps CI/CD pipeline (Gitleaks, Semgrep, Trivy, OWASP ZAP)
└── security/              # Phase 5: Wazuh SIEM rules, Fail2ban jails & Cloudflare Tunnel template
```

## CI/CD Pipeline (`.github/workflows/devsecops.yml`)

Runs on every push and pull request targeting `main`:
1. **Gitleaks** — Scans full Git history for accidentally committed secrets.
2. **Semgrep (SAST)** — Static security analysis on `app/src`.
3. **npm audit & Vite Build** — Checks dependency vulnerabilities (`--audit-level=high`) and compiles `app/dist`.
4. **Trivy (FS & IaC)** — Scans lockfiles, Dockerfiles, Terraform, and Kubernetes manifests for CVEs and misconfigurations.
5. **Container Hardening, Trivy Image & OWASP ZAP (DAST)** — Builds the hardened non-root Nginx image, scans it with Trivy, verifies runtime hardening (UID `101`, read-only FS, headers, `405` on `POST`, `404` on `/.env`), and runs OWASP ZAP against the running container.

## Deploy

### Live Production — Hardened `k3s` Kubernetes (Traefik + `cert-manager` TLS)
```bash
sudo k3s kubectl apply -f k8s/cluster-issuer.yaml
sudo k3s kubectl apply -k k8s/
```

### Alternative — Standalone Docker Compose
```bash
docker compose -f docker/compose.yaml up -d --build
```
