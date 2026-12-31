# The Big 3 Explained From Scratch — Terraform, Docker & Kubernetes (`k3s`)

> **Study Goal:** Go from *total beginner* to *interview-ready* using your **actual live portfolio repository** as the lab. Every concept below maps directly to real files in this repo.

---

## 1. The Starting Point: You Have `app/` (React + Vite Files)

Right now, on your laptop, `app/` is just source code (`App.jsx`, `index.css`, `portfolioData.js`).
If you ask a friend or recruiter to open your portfolio, they can't read `.jsx` files from your laptop. You need:

1. **A secure server & firewall in the cloud** → **Terraform**
2. **A clean, portable, hardened package containing your built site + web server** → **Docker**
3. **A manager that keeps that package alive, isolated, updated, and routed** → **Kubernetes (`k3s`)**

### The Flow Diagram (Mental Model)

```mermaid
flowchart LR
    A["app/ (React source)"] -->|"npm run build"| B["dist/ (HTML, CSS, JS)"]
    B -->|"1. DOCKER\nPackages dist/ + Nginx\ninto an immutable image"| C["Container Image\n(devsecops-portfolio:1.0.0)"]
    T["2. TERRAFORM\nProvisions Cloud Network,\nVCN & Default-Deny Firewall"] --> V["Oracle Cloud VPS\n(Ubuntu 24.04 ARM64)"]
    C -->|"3. KUBERNETES (k3s)\nRuns, monitors, isolates\n& routes traffic to it"| V
    U["Visitor Browser"] -->|"HTTP :80"| V
```

### The One-Sentence Cheat Sheet
| Tool | Question It Answers | Analogy | Your Repo Folder |
| :--- | :--- | :--- | :--- |
| **Terraform** | *Where does it run & who can reach it?* | **The Architect / Builder** (builds the kitchen, walls, locks, plumbing) | [`terraform/`](../terraform/) |
| **Docker** | *How do we package & lock down the app?* | **The Sealed Shipping Container** (contains your dish + exact serving gear) | [`docker/`](../docker/) |
| **Kubernetes (`k3s`)** | *How do we keep it running, healthy & isolated at scale?* | **The Restaurant Manager** (replaces crashed cooks, routes customers, enforces rules) | [`k8s/`](../k8s/) |

**Order in the real world:**
1. **Terraform** builds/secures the **infrastructure** (network, firewall, VM).
2. **Docker** builds the **image** from `app/` + `docker/nginx.conf`.
3. **Kubernetes (`k3s`)** pulls that **image** and runs it safely on the **infrastructure**.

---

## 2. Deep Dive: Docker (Packaging & Container Hardening)

### Beginner Basics
- **`Dockerfile`:** The *recipe*. Instructions to build an image.
- **Image:** The *frozen snapshot* (read-only blueprint). Built once, runs anywhere with the same CPU architecture (`amd64` vs `arm64`!).
- **Container:** A *running instance* of an image. You can run 1 or 100 containers from the same image.
- **Volume / `tmpfs`:** Because containers are ephemeral, anything written inside disappears when removed. `tmpfs` gives Nginx a tiny in-memory scratch folder (`/tmp`) while keeping everything else read-only.

### Why Your [`docker/Dockerfile`](../docker/Dockerfile) Is "Advanced"
1. **Multi-stage build (`AS builder` → `AS runtime`):**
   - Stage 1 uses `node:22-alpine` to compile `app/` into `dist/`.
   - Stage 2 starts fresh from `nginxinc/nginx-unprivileged:1.27-alpine` and copies **only** `dist/`.
   - *Why?* Node.js, `npm`, and source code never exist in production → smaller image, fewer CVEs, smaller attack surface.
2. **Non-root (`USER 101`):**
   - Standard Nginx runs as `root` (UID `0`) to bind port `80`.
   - `nginx-unprivileged` runs as UID `101` (`nginx`) on port `8080`.
   - *Why?* If compromised, the attacker does **not** get `root` inside the container.
3. **Layer caching:**
   - We copy `package.json` + `package-lock.json` and run `npm ci` *before* copying `src/`.
   - *Why?* If you only edit a React button, Docker reuses the cached `node_modules` layer instead of reinstalling everything.
4. **Runtime hardening ([`docker/compose.yaml`](../docker/compose.yaml)):**
   - `read_only: true` → attacker cannot modify files or drop malware on disk.
   - `cap_drop: [ALL]` → strips Linux kernel superpowers.
   - `no-new-privileges:true` → blocks privilege escalation via `setuid` binaries.

### Real Traps We Hit (Interview Gold!)
- **`exec format error`:** Building an `amd64` image on a laptop/CI runner and running it on an **Oracle Ampere A1 (`arm64`)** VPS crashes immediately. Solution: build on ARM64 or use `docker buildx --platform linux/amd64,linux/arm64`.
- **Docker bypasses `ufw`:** Publishing `0.0.0.0:80:8080` writes directly to `iptables` NAT chains. That's why cloud-level firewalls (**OCI NSG / Security List**) matter!

### Docker Commands to Practice on Your VPS
```bash
docker ps                                  # Running containers
docker images                              # Local images & sizes
docker exec portfolio-web id               # Confirm UID 101 (non-root)
docker inspect portfolio-web | head -n 60  # Inspect mounts, caps, network
docker stats --no-stream                   # Live CPU & RAM usage
```

---

## 3. Deep Dive: Terraform (Infrastructure as Code — IaC)

### Beginner Basics
Instead of clicking 20 buttons in the Oracle Cloud Console (where nobody remembers what changed or why), you describe your cloud resources in `.tf` text files:
- **`provider`** ([`versions.tf`](../terraform/versions.tf)): Which cloud API Terraform talks to (`oracle/oci`).
- **`variable`** ([`variables.tf`](../terraform/variables.tf)): Parameterized inputs (`admin_cidr`, `enable_public_http`, `ocpus`). Never hardcode secrets or IPs!
- **`resource`** ([`network.tf`](../terraform/network.tf)): Real cloud objects Terraform creates/manages (`oci_core_vcn`, `oci_core_subnet`, `oci_core_network_security_group`).
- **`output`** ([`outputs.tf`](../terraform/outputs.tf)): Values printed after apply (`vcn_id`, `nsg_id`).
- **`terraform.tfstate`:** Terraform's memory of what *currently exists* in the cloud. **NEVER commit `*.tfstate` or `terraform.tfvars` to Git** (they can contain secrets/OCIDs!).

### The Core Workflow
1. `terraform init` — Downloads the `oracle/oci` provider plugin.
2. `terraform fmt -check` — Ensures clean formatting.
3. `terraform validate` — Checks syntax & variable rules.
4. `terraform plan` — **Dry run!** Shows `+ create`, `~ update`, `- destroy` before touching anything.
5. `terraform apply` — Calls the OCI API to make reality match your `.tf` files.

### Advanced Concepts Already in Your Repo
- **Input validation guardrails:** In [`variables.tf`](../terraform/variables.tf), `validation { condition = var.admin_cidr != "0.0.0.0/0" }` **refuses** to let anyone accidentally open SSH port `22` to the entire Internet!
- **Toggleable zero-trust posture:** `enable_public_http` lets you switch cleanly between direct IP HTTP (`true`) and zero-open-port Cloudflare Tunnel (`false`) using `count = var.enable_public_http ? 1 : 0`.
- **State safety:** `network.tf` manages VCN + NSG separately so you never accidentally destroy a running VM when editing a firewall rule.

---

## 4. Deep Dive: Kubernetes / `k3s` (Orchestration & Isolation)

### Beginner Basics
Docker Compose is great for **1 server, a few containers**. Kubernetes is built to **manage containers declaratively** (and scale across nodes when needed):
- **Pod:** The smallest unit in Kubernetes (wraps 1+ containers, usually your Nginx container).
- **Deployment** ([`k8s/deployment.yaml`](../k8s/deployment.yaml)): Guarantees *"always keep `replicas: 1` healthy copy of `portfolio-web` running; if it crashes, restart it; when updating, use `RollingUpdate` with zero downtime (`maxUnavailable: 0`)."*
- **Service** ([`k8s/service.yaml`](../k8s/service.yaml)): A stable internal IP/DNS name inside the cluster (`ClusterIP` only — never exposed publicly directly).
- **Ingress** ([`k8s/ingress.yaml`](../k8s/ingress.yaml)): The front door (**Traefik** in `k3s`) that receives HTTP traffic and forwards it to the `Service`.
- **Namespace** ([`k8s/namespace.yaml`](../k8s/namespace.yaml)): A logical wall separating your `portfolio` app from `kube-system`.

### Why Your [`k8s/`](../k8s/) Is "Advanced"
- **Pod Security Admission (`restricted`):** `namespace.yaml` literally rejects any pod that tries to run as `root` or escalate privileges!
- **Zero-trust `NetworkPolicy` ([`k8s/networkpolicy.yaml`](../k8s/networkpolicy.yaml)):**
  - Default-denies **all** Ingress and Egress.
  - Allows **only** `kube-system` (Traefik) → `portfolio-web:8080`.
  - Allows **zero egress** — even if an attacker got RCE inside the pod, they could not open a reverse shell or download malware!
- **`automountServiceAccountToken: false`:** The pod has zero credentials to talk to the Kubernetes API.
- **Probes & limits:** `readinessProbe` (wait until `/healthz` returns `200` before sending visitors), `livenessProbe` (restart if hung), and CPU/RAM `limits` (prevent one pod from starving the VPS).
- **Why `k3s` instead of full `kubeadm`?** Full Kubernetes eats ~2+ GB RAM; `k3s` is a single lightweight binary built by Rancher for VPS/edge ARM64 servers.

---

## 5. Five Self-Test Challenges (Beginner → Interview Level)

Try answering all 5 questions in your own words **before scrolling down to the Answer Key!**

1. **Challenge 1 (Beginner — Docker):** Why do we need Nginx inside Docker if we already built React with Vite?
2. **Challenge 2 (Intermediate — Docker):** If you run `docker compose up` with `0.0.0.0:80:8080`, why is the container still safe from running as `root`?
3. **Challenge 3 (Intermediate — Cloud/Docker):** Why did we NOT bind Docker directly to `144.24.207.80:80:8080` on Oracle Cloud?
4. **Challenge 4 (Advanced — Terraform):** What happens if two teammates run `terraform apply` at the same time using local `terraform.tfstate`?
5. **Challenge 5 (Advanced — Kubernetes):** Our `portfolio-web` pod has zero egress in `NetworkPolicy`. If you later added a backend API that calls MySQL, what would break first?

---

### Answer Key (Scroll Only After Answering!)

1. **Challenge 1:** Vite is a **dev server** and compiler—it outputs static files (`dist/`: HTML, CSS, JS). Browsers need an HTTP server to serve those files, enforce security headers (CSP, `X-Frame-Options`), block `POST`/`/.env`, rate-limit bots, and emit structured JSON logs for Wazuh.
2. **Challenge 2:** Docker's host daemon maps host port `80` to container port `8080`. Inside the container's own namespace, Nginx runs as non-root **UID `101`** with `cap_drop: ALL`, `no-new-privileges`, and a read-only root filesystem.
3. **Challenge 3:** Cloud providers use **1:1 NAT**. The public IP lives on Oracle's Internet Gateway, not on the Ubuntu VM's NIC (which only has `127.0.0.1` and a private `10.0.0.x` IP). Binding directly to the public IP fails with `cannot assign requested address`.
4. **Challenge 4:** **State corruption / race condition!** In production teams, you move `terraform.tfstate` to a **remote backend with state locking** (e.g., S3 + DynamoDB or OCI Object Storage) so only one engineer/pipeline can apply at a time.
5. **Challenge 5:** Every outbound connection—including **DNS (UDP/TCP 53 to CoreDNS in `kube-system`)** and MySQL (TCP 3306)! You would have to add explicit egress allow rules for DNS + the database pod selector only.
