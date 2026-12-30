# Wazuh Single-Node Tuning (Oracle Cloud Ampere A1 — ARM64, 2 OCPU, 12 GB RAM)

Rather than copying default TLS certificates or default credentials into this public repository, clone the official `wazuh/wazuh-docker` single-node stack directly on your VPS and apply these three hardening & memory overrides:

1. **ARM64 support:** Use **`wazuh-docker` `v4.14.x` or newer**, which publishes native multi-arch `linux/arm64` Docker images (older tags like `v4.9.2` are `amd64`-only and fail with `exec format error` on Oracle Ampere A1).
2. **Memory tuning (fits cleanly in 12 GB RAM alongside the portfolio):**
   In `wazuh.indexer` environment variables, set:
   ```yaml
   OPENSEARCH_JAVA_OPTS: "-Xms2g -Xmx2g"
   ```
   And on the Ubuntu 24.04 host, ensure `vm.max_map_count`:
   ```bash
   sudo sysctl -w vm.max_map_count=262144
   echo "vm.max_map_count=262144" | sudo tee /etc/sysctl.d/99-wazuh.conf
   ```
3. **Zero public SIEM exposure (bind Dashboard to loopback ONLY):**
   In `wazuh.dashboard` `ports:`, change `"443:5601"` to:
   ```yaml
   ports:
     - "127.0.0.1:8443:5601"
   ```
   And **never** open ports `1514`, `1515`, `55000`, `9200`, `5601`, or `8443` in your OCI Network Security Group.
   Remove any `ports:` mapping from `wazuh.indexer` and `wazuh.manager` unless external remote agents genuinely need to connect over a private VPN.
4. **Generate unique passwords & certs:** Follow Wazuh's official `generate-indexer-certs.yml` step and replace all default credentials before starting.
5. **View the Dashboard privately from your laptop via SSH tunnel:**
   ```powershell
   ssh -L 8443:127.0.0.1:8443 ubuntu@<VPS_PUBLIC_IP>
   ```
   Then open `https://localhost:8443` in your browser.
