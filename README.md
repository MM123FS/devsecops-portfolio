# Mohammed Mouhssine — DevSecOps Portfolio Lab

Self-hosted personal portfolio designed and operated as a production-like DevSecOps laboratory.

## Repository Structure

```text
portfolio/
├── app/                   # Phase 1: React + Vite bilingual portfolio (compiles to static assets)
├── docker/                # Phase 2: Multi-stage hardened non-root Nginx container (upcoming)
├── k8s/                   # Phase 3: k3s manifests with SecurityContext & NetworkPolicy (upcoming)
├── terraform/             # Phase 3: VPS + SSH + default-deny firewall IaC (upcoming)
├── .github/workflows/     # DevSecOps CI/CD pipeline (Gitleaks, Semgrep, Trivy, OWASP ZAP)
├── security/              # Phase 5: Wazuh SIEM log shipping, Fail2ban/CrowdSec & Cloudflare Tunnel (upcoming)
└── docs/                  # Architecture & security runbooks (upcoming)
```

## CI/CD Pipeline (`.github/workflows/devsecops.yml`)

Runs on every push and pull request targeting `main`:
1. **Gitleaks** — Scans full Git history for accidentally committed secrets.
2. **Semgrep (SAST)** — Static security analysis on `app/src`.
3. **npm audit & Vite Build** — Checks dependency vulnerabilities (`--audit-level=high`) and compiles `app/dist`.
4. **Trivy (FS & IaC)** — Scans lockfiles, Dockerfiles, Terraform, and Kubernetes manifests for CVEs and misconfigurations.
5. **OWASP ZAP (DAST)** — Runs a baseline dynamic scan against the built site and uploads `zap-baseline-report.html`.

## Local Preview

```powershell
cd app
npm install
npm run dev
```
