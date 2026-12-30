# Mohammed Mouhssine — DevSecOps Portfolio Lab

Self-hosted personal portfolio designed and operated as a production-like DevSecOps laboratory.

## Repository Structure

```text
portfolio/
├── app/                   # Phase 1: React + Vite bilingual portfolio (compiles to static assets)
├── docker/                # Phase 2: Multi-stage hardened non-root Nginx container + compose.yaml
├── k8s/                   # Phase 3: Hardened k3s manifests (PSA restricted, NetworkPolicy, non-root)
├── terraform/             # Phase 3: Oracle Cloud (Ampere A1) VCN + default-deny NSG IaC
├── .github/workflows/     # DevSecOps CI/CD pipeline (Gitleaks, Semgrep, Trivy, OWASP ZAP)
├── security/              # Phase 5: Wazuh SIEM log shipping, Fail2ban/CrowdSec & Cloudflare Tunnel (upcoming)
└── docs/                  # Architecture & deployment runbooks (Phase 3 OCI ARM64 guide)
```

## CI/CD Pipeline (`.github/workflows/devsecops.yml`)

Runs on every push and pull request targeting `main`:
1. **Gitleaks** — Scans full Git history for accidentally committed secrets.
2. **Semgrep (SAST)** — Static security analysis on `app/src`.
3. **npm audit & Vite Build** — Checks dependency vulnerabilities (`--audit-level=high`) and compiles `app/dist`.
4. **Trivy (FS & IaC)** — Scans lockfiles, Dockerfiles, Terraform, and Kubernetes manifests for CVEs and misconfigurations.
5. **Container Hardening, Trivy Image & OWASP ZAP (DAST)** — Builds the hardened non-root Nginx image, scans it with Trivy, verifies runtime hardening (UID `101`, read-only FS, headers, `405` on `POST`, `404` on `/.env`), and runs OWASP ZAP against the running container.

## Local Preview

### Option A — Dev server (Phase 1)
```powershell
cd app
npm install
npm run dev
```

### Option B — Hardened Docker container (Phase 2)
```powershell
docker compose -f docker/compose.yaml up --build
```
Then open `http://127.0.0.1:8080`.
