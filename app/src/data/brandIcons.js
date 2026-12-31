import {
  siDocker,
  siTerraform,
  siKubernetes,
  siUbuntu,
  siNginx,
  siGithubactions,
  siTrivy,
  siRust,
  siKalilinux,
  siPython,
  siMysql,
  siGit,
  siCisco,
  siFortinet
} from 'simple-icons';

// Official brand SVGs rendered locally (zero external CDN requests -> strict CSP safe).
// Full brand colors optimized for dark glassmorphic tiles.
export const BRAND_ICONS = {
  Docker: { path: siDocker.path, color: '#2496ED' },
  Terraform: { path: siTerraform.path, color: '#844FBA' },
  Wazuh: {
    // Official-inspired Wazuh W-shield mark
    custom: 'wazuh',
    color: '#00A9E0'
  },
  Kubernetes: { path: siKubernetes.path, color: '#326CE5' },
  'Oracle Cloud': {
    custom: 'oracle',
    color: '#F80000'
  },
  Ubuntu: { path: siUbuntu.path, color: '#E95420' },
  Nginx: { path: siNginx.path, color: '#009639' },
  'GitHub Actions': { path: siGithubactions.path, color: '#2088FF' },
  Trivy: { path: siTrivy.path, color: '#6366F1' },
  Rust: { path: siRust.path, color: '#DEA584' },
  'Kali Linux': { path: siKalilinux.path, color: '#557C94' },
  Python: { path: siPython.path, color: '#3776AB' },
  MySQL: { path: siMysql.path, color: '#4479A1' },
  Git: { path: siGit.path, color: '#F03C2E' },
  Cisco: { path: siCisco.path, color: '#1BA0D7' },
  Fortinet: { path: siFortinet.path, color: '#EE3124' }
};
