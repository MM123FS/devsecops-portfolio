# Phase 5 Runbook — Wazuh SIEM, Fail2ban & Optional Cloudflare Tunnel

Target VPS: Oracle Cloud Ampere A1 (`linux/arm64`, 2 OCPUs, 12 GB RAM, Ubuntu 24.04).

> **Strict Privacy Rule:** Never expose raw visitor IPs, `/var/log/auth.log`, or the Wazuh Dashboard publicly on the portfolio website or in screenshots/Git commits.

---

## 1. Stream Portfolio Nginx JSON Logs to Host File
Docker wraps stdout in a JSON envelope, so streaming raw container logs to `/var/log/portfolio/access.json` gives **Wazuh** and **Fail2ban** clean Nginx JSON lines directly:

```bash
sudo mkdir -p /var/log/portfolio
sudo tee /etc/systemd/system/portfolio-log-shipper.service > /dev/null <<'EOF'
[Unit]
Description=Stream portfolio-web JSON logs for Wazuh and Fail2ban
After=docker.service
Requires=docker.service

[Service]
Type=simple
ExecStart=/bin/sh -c 'exec docker logs -f --since 0m portfolio-web >> /var/log/portfolio/access.json 2>/dev/null'
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable --now portfolio-log-shipper.service
```

Add logrotate so disk usage stays tiny:
```bash
sudo tee /etc/logrotate.d/portfolio-logs > /dev/null <<'EOF'
/var/log/portfolio/access.json {
    daily
    rotate 14
    compress
    missingok
    notifempty
    copytruncate
}
EOF
```

---

## 2. Deploy Wazuh Single-Node (ARM64, Loopback-Only Dashboard)
Follow [`security/wazuh/README-tuning.md`](../security/wazuh/README-tuning.md) to:
1. Tune `OPENSEARCH_JAVA_OPTS: "-Xms2g -Xmx2g"` and `vm.max_map_count=262144`.
2. Bind **Wazuh Dashboard** strictly to `127.0.0.1:8443:5601`.
3. Copy [`security/wazuh/local_rules.xml`](../security/wazuh/local_rules.xml) to `/var/ossec/etc/rules/local_rules.xml`.
4. Merge [`security/wazuh/wazuh-agent-localfile.xml`](../security/wazuh/wazuh-agent-localfile.xml) into `/var/ossec/etc/ossec.conf`.
5. Validate rules and restart Wazuh Manager:
   ```bash
   docker exec single-node-wazuh.manager-1 /var/ossec/bin/wazuh-logtest
   docker restart single-node-wazuh.manager-1
   ```

---

## 3. View the Wazuh Dashboard Privately (SSH Tunnel)
From your Windows PC (PowerShell):
```powershell
ssh -L 8443:127.0.0.1:8443 ubuntu@<VPS_PUBLIC_IP>
```
Open **`https://localhost:8443`** in your browser. Zero SIEM ports are ever opened on OCI.

---

## 4. Enable Fail2ban Active Protection
```bash
sudo apt update && sudo apt install -y fail2ban
sudo cp security/fail2ban/nginx-probes.conf /etc/fail2ban/filter.d/nginx-probes.conf
sudo cp security/fail2ban/jail.local /etc/fail2ban/jail.local
sudo systemctl enable --now fail2ban
sudo fail2ban-client status
sudo fail2ban-client status sshd
sudo fail2ban-client status nginx-probes
```

---

## 5. Safe Self-Test (Verify Alerts Fire in Wazuh)
Run harmless probes against your own VPS public IP and watch Rules `100101` / `100102` light up in the Wazuh Dashboard:
```bash
# Triggers Rule 100101 (dotfile probe, blocked with HTTP 404)
curl -i http://<VPS_PUBLIC_IP>/.env

# Triggers Rule 100102 (disallowed POST method, blocked with HTTP 405)
curl -i -X POST http://<VPS_PUBLIC_IP>/
```

---

## 6. Optional Upgrade: Cloudflare Tunnel (Zero Open Web Ports)
Once you attach a custom domain:
1. Create a tunnel in **Cloudflare Zero Trust → Networks → Tunnels**.
2. Save the token in a gitignored `.env` (`CLOUDFLARE_TUNNEL_TOKEN=...`) and run `docker compose -f security/cloudflare/compose.tunnel.yaml up -d`.
3. Switch `docker/compose.yaml` back to `127.0.0.1:8080:8080` and set `enable_public_http = false` in `terraform/terraform.tfvars`.
