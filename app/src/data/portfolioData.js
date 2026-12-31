export const ROLE_IDS = ['devsecops', 'cyber', 'sysadmin'];

export const portfolioData = {
  profile: {
    name: 'Mohammed Mouhssine',
    location: 'Toulon, France',
    mobility: {
      fr: 'Mobilité : Île-de-France / PACA',
      en: 'Mobility: Île-de-France / PACA (France)'
    },
    email: 'mohammedmouhssine95@gmail.com',
    github: 'https://github.com/MM123FS',
    githubHandle: 'github.com/MM123FS',
    linkedin: 'https://www.linkedin.com/in/mohammed-mouhssine123',
    linkedinHandle: 'linkedin.com/in/mohammed-mouhssine123',
    availability: {
      fr: 'Stage 4–6 mois · Mai 2027',
      en: '4–6 mo Internship · May 2027'
    },
    liveLab: {
      ip: '144.24.207.80',
      host: 'Oracle Cloud A1 Flex'
    }
  },

  roles: {
    devsecops: {
      id: 'devsecops',
      label: { fr: 'DevSecOps & Cloud', en: 'DevSecOps & Cloud' },
      shortLabel: 'DevSecOps',
      tagline: {
        fr: 'Étudiant Ingénieur — DevSecOps, Cloud & Automatisation Sécurisée',
        en: 'Engineering Student — DevSecOps, Cloud & Secure Automation'
      },
      summary: {
        fr: "Je conçois ce portfolio comme un laboratoire de production sur Oracle Cloud (ARM64) : conteneur Nginx non-root, IaC Terraform par défaut fermée, manifestes k3s durcis et pipeline CI/CD automatisé (Gitleaks, Semgrep, Trivy, OWASP ZAP).",
        en: 'I engineer this portfolio as a live production-style lab on Oracle Cloud (ARM64): non-root Nginx container, default-deny Terraform IaC, hardened k3s manifests, and automated CI/CD security gates (Gitleaks, Semgrep, Trivy, OWASP ZAP).'
      },
      metrics: [
        { value: '5/5', label: { fr: 'Contrôles CI/CD actifs', en: 'Active CI/CD gates' } },
        { value: 'UID 101', label: { fr: 'Conteneur non-root', en: 'Non-root runtime' } },
        { value: '0', label: { fr: 'FAIL OWASP ZAP', en: 'OWASP ZAP FAILs' } },
        { value: '12 GB', label: { fr: 'Oracle A1 ARM64', en: 'Oracle A1 ARM64' } }
      ]
    },
    cyber: {
      id: 'cyber',
      label: { fr: 'Cybersécurité & Pentest', en: 'Cybersecurity & Pentest' },
      shortLabel: 'Cyber / Sec',
      tagline: {
        fr: 'Étudiant Ingénieur — Défense Blue Team, Détection SIEM & Sécurité Offensive',
        en: 'Engineering Student — Blue Team Detection, SIEM & Offensive Labs'
      },
      summary: {
        fr: "Du développement d’un moteur OSINT/SOCMINT en Rust à l’exploitation contrôlée de failles ARP/DNS en lab isolé, jusqu’à la détection temps réel de sondes web et brute-force SSH via Wazuh SIEM et Fail2ban.",
        en: 'From building a Rust OSINT/SOCMINT engine and running isolated ARP/DNS MITM labs, to real-time web-probe and SSH brute-force detection powered by Wazuh SIEM and Fail2ban.'
      },
      metrics: [
        { value: '5', label: { fr: 'Règles Wazuh perso', en: 'Custom Wazuh rules' } },
        { value: '65', label: { fr: 'Contrôles ZAP PASS', en: 'ZAP checks PASSED' } },
        { value: '405/404', label: { fr: 'POST & /.env bloqués', en: 'POST & /.env blocked' } },
        { value: 'MITRE', label: { fr: 'Règles mappées ATT&CK', en: 'ATT&CK-mapped rules' } }
      ]
    },
    sysadmin: {
      id: 'sysadmin',
      label: { fr: 'Systèmes & Réseaux', en: 'Systems & Network' },
      shortLabel: 'Sys & Net',
      tagline: {
        fr: 'Étudiant Ingénieur — Administration Linux, Active Directory & Architectures Réseau',
        en: 'Engineering Student — Linux Admin, Active Directory & Network Architecture'
      },
      summary: {
        fr: "Expérience pratique en support IT L1 (Groupe Al Omrane), déploiement Active Directory sous Windows Server, segmentation multi-VLAN/OSPF et exploitation d’un VPS Ubuntu 24.04 durci (iptables, Fail2ban, SSH tunnel).",
        en: 'Hands-on experience across L1 IT support (Groupe Al Omrane), Windows Server Active Directory, multi-VLAN/OSPF segmentation, and hardening an Ubuntu 24.04 VPS (iptables, Fail2ban, SSH tunneling).'
      },
      metrics: [
        { value: '4', label: { fr: 'Couches firewall', en: 'Firewall layers' } },
        { value: '2 OCPU', label: { fr: 'Ubuntu 24.04 ARM64', en: 'Ubuntu 24.04 ARM64' } },
        { value: 'VLAN', label: { fr: 'OSPF & HTTPS/SFTP', en: 'OSPF & HTTPS/SFTP' } },
        { value: 'AD DS', label: { fr: 'Domain & RBAC', en: 'Domain & RBAC' } }
      ]
    }
  },

  nav: {
    fr: {
      architecture: 'Architecture',
      projects: 'Projets',
      security: 'DevSecOps',
      experience: 'Parcours'
    },
    en: {
      architecture: 'Architecture',
      projects: 'Projects',
      security: 'DevSecOps',
      experience: 'Background'
    }
  },

  architecture: {
    title: {
      fr: 'Architecture & Live Ops',
      en: 'Architecture & Live Ops'
    },
    subtitle: {
      fr: 'Cliquez sur chaque nœud pour inspecter la séparation des couches, les contrôles de durcissement et les extraits de configuration réels du dépôt.',
      en: 'Click any node to inspect layer separation, hardening controls, and sanitized configuration snippets from this repository.'
    },
    nodes: [
      {
        id: 'visitor',
        step: '01',
        label: { fr: 'Visiteur / Recruteur', en: 'Visitor / Recruiter' },
        tech: 'HTTP / CSP Strict',
        zone: 'Internet',
        summary: {
          fr: 'Les requêtes arrivent sur le port 80 du VPS via NAT Oracle Cloud. Chaque réponse impose des en-têtes navigateur stricts sans traqueurs tiers.',
          en: 'Requests enter port 80 on the VPS via Oracle Cloud 1:1 NAT. Every response enforces strict browser security headers with zero third-party trackers.'
        },
        hardening: {
          fr: [
            'Content-Security-Policy avec default-src \'none\' et script-src \'self\'',
            'Protection anti-clickjacking (X-Frame-Options: DENY) et anti-MIME sniffing',
            'Zéro cookie publicitaire, zéro police externe ou script non maîtrisé'
          ],
          en: [
            'Content-Security-Policy with default-src \'none\' and script-src \'self\'',
            'Anti-clickjacking (X-Frame-Options: DENY) and MIME-sniffing protection',
            'Zero ad cookies, zero external font CDNs or untrusted scripts'
          ]
        },
        snippetTitle: 'docker/security-headers.conf',
        snippet: `add_header Content-Security-Policy "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self';" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;`
      },
      {
        id: 'cloudflare',
        step: '02',
        label: { fr: 'OCI NSG & Fail2ban', en: 'OCI NSG & Fail2ban' },
        tech: 'Cloud + Host FW',
        zone: 'Perimeter / Edge',
        summary: {
          fr: 'Pare-feu cloud default-deny (Terraform) doublé d’iptables et Fail2ban sur Ubuntu 24.04. Option Cloudflare Tunnel prête pour fermer le port 80.',
          en: 'Default-deny cloud firewall (Terraform) paired with Ubuntu 24.04 iptables and Fail2ban. Optional Cloudflare Tunnel template ready to close port 80.'
        },
        hardening: {
          fr: [
            'SSH (22) restreint à admin_cidr uniquement (refuse 0.0.0.0/0 dans Terraform)',
            'Ports 8080, 6443, 8443, 9200, 1514 et 55000 jamais exposés sur Internet',
            'Fail2ban bannit automatiquement les scanners répétés (sshd & nginx-probes)'
          ],
          en: [
            'SSH (22) restricted strictly to admin_cidr (Terraform rejects 0.0.0.0/0)',
            'Ports 8080, 6443, 8443, 9200, 1514, and 55000 never exposed publicly',
            'Fail2ban automatically bans repeat offenders (sshd & nginx-probes)'
          ]
        },
        snippetTitle: 'terraform/variables.tf (Guardrail)',
        snippet: `variable "admin_cidr" {
  type = string
  validation {
    condition     = var.admin_cidr != "0.0.0.0/0"
    error_message = "Refusing to open SSH (port 22) to 0.0.0.0/0."
  }
}`
      },
      {
        id: 'ingress',
        step: '03',
        label: { fr: 'Ingress k3s (Traefik)', en: 'k3s Ingress (Traefik)' },
        tech: 'Kubernetes / k3s',
        zone: 'Cluster Control',
        summary: {
          fr: 'Namespace dédié avec Pod Security Admission restricted et NetworkPolicy default-deny (zéro trafic sortant autorisé depuis le pod).',
          en: 'Dedicated namespace enforcing Pod Security Admission restricted and a default-deny NetworkPolicy with zero outbound egress allowed.'
        },
        hardening: {
          fr: [
            'automountServiceAccountToken: false (zéro jeton API Kubernetes)',
            'NetworkPolicy ingress restreinte à kube-system (Traefik) → TCP/8080',
            'Zéro egress : empêche les reverse shells ou téléchargements malveillants'
          ],
          en: [
            'automountServiceAccountToken: false (no Kubernetes API credentials)',
            'Ingress allowed strictly from kube-system (Traefik) → TCP/8080',
            'Zero egress: blocks reverse shells and outbound malware downloads'
          ]
        },
        snippetTitle: 'k8s/networkpolicy.yaml',
        snippet: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: portfolio
spec:
  podSelector: {}
  policyTypes: ["Ingress", "Egress"]`
      },
      {
        id: 'container',
        step: '04',
        label: { fr: 'Conteneur Nginx Durci', en: 'Hardened Nginx Container' },
        tech: 'Non-Root / Read-Only',
        zone: 'Workload Pod',
        summary: {
          fr: 'Build multi-stage : Node compile les assets statiques puis est supprimé. Seul Nginx unprivileged (UID 101) sert dist/ en lecture seule.',
          en: 'Multi-stage build: Node compiles static assets and is discarded. Only unprivileged Nginx (UID 101) serves dist/ read-only.'
        },
        hardening: {
          fr: [
            'read_only: true, cap_drop: ALL, no-new-privileges: true',
            'Méthodes HTTP limitées à GET/HEAD (405 sur POST) & dotfiles bloqués (404)',
            'Rate limiting 10r/s (burst 20 → HTTP 429) & server_tokens off'
          ],
          en: [
            'read_only: true, cap_drop: ALL, no-new-privileges: true',
            'HTTP methods restricted to GET/HEAD (405 on POST) & dotfiles blocked (404)',
            'Rate limiting 10r/s (burst 20 → HTTP 429) & server_tokens off'
          ]
        },
        snippetTitle: 'docker/compose.yaml (Hardening)',
        snippet: `read_only: true
user: "101:101"
cap_drop:
  - ALL
security_opt:
  - no-new-privileges:true
tmpfs:
  - /tmp:rw,noexec,nosuid,size=16m`
      },
      {
        id: 'siem',
        step: '05',
        label: { fr: 'Logs → Wazuh SIEM', en: 'Logs → Wazuh SIEM' },
        tech: 'Wazuh v4.14 ARM64',
        zone: 'SOC & Telemetry',
        summary: {
          fr: 'Logs Nginx JSON, SSH auth.log et Fail2ban sont montés en lecture seule dans Wazuh Manager. Dashboard accessible uniquement via tunnel SSH.',
          en: 'Nginx JSON access logs, SSH auth.log, and Fail2ban logs are bind-mounted read-only into Wazuh Manager. Dashboard accessible solely over SSH tunnel.'
        },
        hardening: {
          fr: [
            'Dashboard verrouillé sur 127.0.0.1:8443 (zéro exposition publique)',
            'Règles perso 100101–100105 mappées MITRE ATT&CK (T1595.002, T1190)',
            'Corrélation stateful : 6+ erreurs 403/404 en 60s → alerte scanner niveau 10'
          ],
          en: [
            'Dashboard locked to 127.0.0.1:8443 (zero public exposure)',
            'Custom rules 100101–100105 mapped to MITRE ATT&CK (T1595.002, T1190)',
            'Stateful correlation: 6+ 403/404 hits in 60s → level-10 scanner alert'
          ]
        },
        snippetTitle: 'security/wazuh/local_rules.xml',
        snippet: `<rule id="100101" level="6">
  <if_sid>100100</if_sid>
  <field name="uri" type="pcre2">(?i)(/\\.env|/\\.git|/wp-login\\.php)</field>
  <mitre><id>T1595.002</id></mitre>
</rule>`
      }
    ]
  },

  projects: {
    title: {
      fr: 'Projets & Études de Cas',
      en: 'Projects & Case Studies'
    },
    subtitle: {
      fr: 'Filtrez par rôle, mot-clé ou technologie. Cliquez sur un projet pour ouvrir l’étude de cas complète (Problème → Action → Résultat).',
      en: 'Filter by role lens, search, or stack tags. Click any project to open its full case study drawer (Problem → Action → Result).'
    },
    searchPlaceholder: {
      fr: 'Rechercher un projet, outil ou protocole…',
      en: 'Search project, tool, or protocol…'
    },
    allTagsLabel: { fr: 'Tout', en: 'All' },
    viewGrid: { fr: 'Grille', en: 'Grid' },
    viewTable: { fr: 'Index', en: 'Index' },
    openCaseStudy: { fr: 'Étude de cas', en: 'Case Study' },
    items: [
      {
        id: 'devsecops-portfolio-lab',
        year: '2026',
        visual: { code: 'OCI · k3s · WAZUH', sub: 'UID 101 · 0 FAIL', accent: 'devsecops' },
        roles: ['devsecops', 'cyber', 'sysadmin'],
        roleOrder: { devsecops: 1, cyber: 2, sysadmin: 1 },
        title: {
          fr: 'Portfolio Lab DevSecOps Auto-Hébergé',
          en: 'Self-Hosted DevSecOps Portfolio Lab'
        },
        hook: {
          fr: 'Infrastructure de production sur Oracle Cloud ARM64 avec CI/CD sécurisée et SIEM Wazuh privé.',
          en: 'Production-style Oracle Cloud ARM64 stack with automated security gates and private Wazuh SIEM.'
        },
        cardTags: ['Docker', 'CI/CD', 'Wazuh SIEM'],
        tags: ['Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Wazuh SIEM', 'Nginx', 'Ubuntu'],
        caseStudy: {
          fr: {
            problem:
              'Un portfolio statique classique prouve peu de compétences concrètes en ingénierie sécurité. L’objectif était de concevoir et exploiter une vraie plateforme sécurisée sur un VPS gratuit.',
            action:
              'Déploiement d’un conteneur multi-stage Nginx non-root (UID 101, read-only, cap_drop ALL), IaC Terraform OCI default-deny, manifestes k3s (PSA restricted, zéro egress), pipeline GitHub Actions (Gitleaks, Semgrep, Trivy, OWASP ZAP) et Wazuh v4.14 ARM64 + Fail2ban derrière tunnel SSH.',
            result:
              '5/5 jobs CI/CD verts, 0 FAIL OWASP ZAP (65 PASS), POST et /.env bloqués (405/404), et alertes MITRE ATT&CK remontées en direct dans Wazuh.'
          },
          en: {
            problem:
              'A flat static portfolio rarely proves real-world security engineering skills. The goal was to architect and operate a hardened, budget-friendly production lab on a single VPS.',
            action:
              'Built a multi-stage non-root Nginx container (UID 101, read-only FS, cap_drop ALL), default-deny OCI Terraform IaC, hardened k3s manifests (PSA restricted, zero egress), automated CI/CD (Gitleaks, Semgrep, Trivy, OWASP ZAP), and ARM64 Wazuh v4.14 + Fail2ban accessed only via SSH tunnel.',
            result:
              '5/5 CI/CD security checks green, 0 OWASP ZAP FAILs (65 PASS), POST & /.env blocked (405/404), and live MITRE ATT&CK web-probe alerts inside Wazuh.'
          }
        }
      },
      {
        id: 'rust-osint',
        year: '2026',
        visual: { code: 'RUST · AXUM · CLI', sub: 'ASYNC · OSINT', accent: 'cyber' },
        roles: ['cyber', 'devsecops'],
        roleOrder: { devsecops: 3, cyber: 1, sysadmin: 5 },
        title: {
          fr: 'Moteur OSINT & SOCMINT sous Rust',
          en: 'OSINT & SOCMINT Engine in Rust'
        },
        hook: {
          fr: 'Extraction et corrélation de données publiques (GitHub, LinkedIn, Instagram) via API Axum et CLI.',
          en: 'Public profile extraction and correlation (GitHub, LinkedIn, Instagram) via async Axum API & CLI.'
        },
        cardTags: ['Rust', 'Axum', 'OSINT'],
        tags: ['Rust', 'Axum', 'OSINT', 'CLI', 'Security'],
        caseStudy: {
          fr: {
            problem:
              'La collecte manuelle d’empreintes numériques publiques sur plusieurs plateformes est lente, répétitive et sujette aux erreurs de formatage.',
            action:
              'Conception d’un backend asynchrone en Rust (Tokio/Axum) découpé en modules d’extraction par plateforme, couplé à un binaire CLI pour l’export structuré.',
            result:
              'Outil rapide et sûr en mémoire (garanties ownership Rust), périmètre strictement limité aux sources publiques et validation des entrées API.'
          },
          en: {
            problem:
              'Manually gathering and correlating public digital footprints across multiple platforms is slow, repetitive, and inconsistent.',
            action:
              'Built an asynchronous Rust backend (Tokio/Axum) with modular platform extractors and a dedicated CLI binary for automated, structured exports.',
            result:
              'Memory-safe execution via Rust ownership guarantees, strictly scoped to publicly accessible sources with validated API inputs.'
          }
        }
      },
      {
        id: 'wazuh-soc',
        year: '2026',
        visual: { code: 'WAZUH · UBUNTU', sub: 'SSH · HYDRA', accent: 'cyber' },
        roles: ['cyber', 'sysadmin', 'devsecops'],
        roleOrder: { devsecops: 2, cyber: 2, sysadmin: 3 },
        title: {
          fr: 'Mini SOC Home Lab (Wazuh SIEM)',
          en: 'Mini SOC Home Lab (Wazuh SIEM)'
        },
        hook: {
          fr: 'Détection temps réel d’attaques brute-force SSH simulées avec Hydra sur agent Ubuntu.',
          en: 'Real-time detection of controlled Hydra SSH brute-force attacks on an Ubuntu agent.'
        },
        cardTags: ['Wazuh SIEM', 'Ubuntu', 'Blue Team'],
        tags: ['Wazuh SIEM', 'Ubuntu', 'Blue Team', 'SSH', 'Hydra'],
        caseStudy: {
          fr: {
            problem:
              'Comprendre concrètement le fonctionnement d’un SOC (ingestion de logs, corrélation, escalade de sévérité) au-delà de la théorie.',
            action:
              'Déploiement d’un serveur Wazuh SIEM centralisant la télémétrie d’un agent Ubuntu, suivi de simulations brute-force SSH contrôlées avec Hydra.',
            result:
              'Validation de la chaîne complète de détection Blue Team : parsing auth.log, déclenchement des règles, identification IP source et triage d’alertes.'
          },
          en: {
            problem:
              'Move beyond theory to practice end-to-end SOC operations: log collection, decoding, rule correlation, and alert triage.',
            action:
              'Deployed a central Wazuh SIEM server monitoring an Ubuntu agent, then ran controlled SSH brute-force simulations using Hydra.',
            result:
              'Verified the full Blue Team detection pipeline: auth.log ingestion, alert escalation, source IP attribution, and incident triage.'
          }
        }
      },
      {
        id: 'active-directory',
        year: '2025',
        visual: { code: 'AD DS · GPO · DNS', sub: 'WINDOWS SERVER', accent: 'sysadmin' },
        roles: ['sysadmin', 'cyber'],
        roleOrder: { devsecops: 4, cyber: 4, sysadmin: 2 },
        title: {
          fr: 'Active Directory sous Windows Server',
          en: 'Active Directory on Windows Server'
        },
        hook: {
          fr: 'Annuaire centralisé, Unités d’Organisation, groupes de sécurité et contrôle d’accès moindre privilège.',
          en: 'Centralized domain controller, OUs, security groups, and least-privilege access control.'
        },
        cardTags: ['Active Directory', 'Windows Server', 'IAM'],
        tags: ['Active Directory', 'Windows Server', 'IAM', 'RBAC'],
        caseStudy: {
          fr: {
            problem:
              'La gestion locale des comptes utilisateurs ne passe pas à l’échelle en entreprise et multiplie les risques de droits excessifs.',
            action:
              'Installation d’un contrôleur de domaine AD DS avec DNS intégré, structuration en OU, création des comptes/groupes et politiques d’accès.',
            result:
              'Administration centralisée IAM alignée sur le moindre privilège et meilleure compréhension des frontières de sécurité Active Directory.'
          },
          en: {
            problem:
              'Managing local accounts per workstation does not scale and introduces excessive-privilege risks across enterprise networks.',
            action:
              'Configured an AD DS domain controller with integrated DNS, organized OUs, security groups, and scoped shared-resource permissions.',
            result:
              'Centralized least-privilege IAM administration and stronger practical grasp of Active Directory security boundaries.'
          }
        }
      },
      {
        id: 'mitm-lab',
        year: '2025',
        visual: { code: 'KALI · BETTERCAP', sub: 'ARP · DNS LAB', accent: 'cyber' },
        roles: ['cyber'],
        roleOrder: { devsecops: 6, cyber: 3, sysadmin: 6 },
        title: {
          fr: 'Simulation MITM en Laboratoire Isolé',
          en: 'MITM Simulation in Isolated Lab'
        },
        hook: {
          fr: 'Analyse pratique de l’empoisonnement ARP/DNS et des contre-mesures (DAI, DNSSEC, HTTPS).',
          en: 'Hands-on ARP/DNS spoofing analysis in an isolated lab with defensive countermeasures.'
        },
        cardTags: ['Kali Linux', 'Bettercap', 'MITM'],
        tags: ['Kali Linux', 'Bettercap', 'MITM', 'Security'],
        caseStudy: {
          fr: {
            problem:
              'Visualiser concrètement comment le trafic local non chiffré peut être intercepté et redirigé en couche 2/3.',
            action:
              'Mise en place d’un réseau virtuel strictement isolé (Kali Linux + Windows VM) et exécution contrôlée de scénarios ARP/DNS spoofing via Bettercap.',
            result:
              'Maîtrise des mécanismes d’attaque MITM et évaluation des défenses associées : Dynamic ARP Inspection (DAI), DNSSEC et TLS/HSTS.'
          },
          en: {
            problem:
              'Understand first-hand how unencrypted local network traffic can be intercepted and redirected at Layers 2 and 3.',
            action:
              'Built a strictly isolated virtual network (Kali Linux + Windows VM) and executed controlled ARP/DNS spoofing tests with Bettercap.',
            result:
              'Deep comprehension of spoofing mechanics and practical evaluation of countermeasures: DAI, DNSSEC, and HTTPS/HSTS.'
          }
        }
      },
      {
        id: 'secure-network-lab',
        year: '2025',
        visual: { code: 'VLAN · OSPF · SFTP', sub: 'SEGMENTATION', accent: 'sysadmin' },
        roles: ['sysadmin', 'devsecops'],
        roleOrder: { devsecops: 5, cyber: 5, sysadmin: 2 },
        title: {
          fr: 'Architecture Réseau Sécurisée Multi-VLAN',
          en: 'Secure Multi-VLAN Network Lab'
        },
        hook: {
          fr: 'Topologie d’entreprise segmentée avec routage OSPF et services chiffrés (HTTPS, DNS, DHCP, SFTP).',
          en: 'Segmented enterprise topology with OSPF routing and encrypted core services (HTTPS, DNS, DHCP, SFTP).'
        },
        cardTags: ['VLAN', 'OSPF', 'Network'],
        tags: ['VLAN', 'OSPF', 'Network', 'SFTP', 'Security'],
        caseStudy: {
          fr: {
            problem:
              'Un réseau plat expose tous les services critiques en cas de compromission d’un seul poste.',
            action:
              'Conception d’une topologie multi-VLAN avec routage dynamique OSPF, services DNS/DHCP et migration vers HTTPS/SFTP.',
            result:
              'Cloisonnement logique des flux entre segments et suppression des protocoles de transfert en clair.'
          },
          en: {
            problem:
              'A flat network exposes every critical service laterally if a single endpoint is compromised.',
            action:
              'Designed a multi-VLAN topology with OSPF dynamic routing, core DNS/DHCP services, and encrypted HTTPS/SFTP protocols.',
            result:
              'Logical traffic isolation across segments and elimination of cleartext management/transfer protocols.'
          }
        }
      }
    ]
  },

  securityPosture: {
    title: {
      fr: 'Posture DevSecOps & Pipeline CI/CD',
      en: 'DevSecOps Posture & CI/CD Pipeline'
    },
    subtitle: {
      fr: 'Chaque push sur main exécute 5 contrôles automatisés avant tout déploiement.',
      en: 'Every push to main runs 5 automated security and build verification jobs.'
    },
    workflowUrl:
      'https://github.com/MM123FS/devsecops-portfolio/actions/workflows/devsecops.yml',
    pipelineStages: [
      {
        name: 'Gitleaks',
        type: 'Secret Scan',
        status: 'Active CI',
        desc: {
          fr: 'Scanne tout l’historique Git (fetch-depth: 0) avec masquage --redact.',
          en: 'Scans full Git history (fetch-depth: 0) with --redact log masking.'
        }
      },
      {
        name: 'Semgrep',
        type: 'SAST',
        status: 'Active CI',
        desc: {
          fr: 'Analyse statique React/JS (p/javascript, p/react, p/security-audit).',
          en: 'Static analysis on React/JS (p/javascript, p/react, p/security-audit).'
        }
      },
      {
        name: 'Trivy',
        type: 'SCA / IaC / Image',
        status: 'Active CI',
        desc: {
          fr: 'Vérifie lockfiles, Dockerfile, Terraform, k8s YAML et l’image finale.',
          en: 'Scans lockfiles, Dockerfile, Terraform, k8s YAML, and built image.'
        }
      },
      {
        name: 'OWASP ZAP',
        type: 'DAST',
        status: 'Active CI',
        desc: {
          fr: 'Baseline scan contre le conteneur Nginx durci (0 FAIL, 65 PASS).',
          en: 'Baseline scan against the hardened Nginx container (0 FAIL, 65 PASS).'
        }
      }
    ],
    headers: [
      {
        name: 'Content-Security-Policy',
        value:
          "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        purpose: {
          fr: 'Bloque scripts tiers (XSS), polices externes et intégration iframe.',
          en: 'Blocks third-party scripts (XSS), external fonts, and framing.'
        }
      },
      {
        name: 'X-Frame-Options',
        value: 'DENY',
        purpose: {
          fr: 'Empêche le clickjacking.',
          en: 'Prevents clickjacking.'
        }
      },
      {
        name: 'X-Content-Type-Options',
        value: 'nosniff',
        purpose: {
          fr: 'Empêche le sniffing MIME.',
          en: 'Prevents MIME-type sniffing.'
        }
      },
      {
        name: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
        purpose: {
          fr: 'Limite les fuites d’URL externes.',
          en: 'Limits cross-origin URL leakage.'
        }
      },
      {
        name: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        purpose: {
          fr: 'Désactive les API navigateur inutilisées.',
          en: 'Disables unused browser APIs.'
        }
      },
      {
        name: 'Strict-Transport-Security',
        value: 'max-age=31536000; includeSubDomains',
        purpose: {
          fr: 'Force HTTPS dès qu’un domaine TLS est en frontal.',
          en: 'Enforces HTTPS once TLS terminates in front.'
        }
      }
    ]
  },

  experience: {
    title: {
      fr: 'Formation & Parcours',
      en: 'Education & Experience'
    },
    subtitle: {
      fr: 'Une progression structurée entre fondamentaux ingénieur, sécurité applicative et infrastructure.',
      en: 'A structured progression from engineering fundamentals to application security and infrastructure.'
    },
    timeline: [
      {
        type: 'edu',
        period: '2026 – Présent',
        periodEn: '2026 – Present',
        title: {
          fr: 'Cycle Ingénieur — Spécialisation Cybersécurité (Bac+4)',
          en: 'Engineering Degree — Cybersecurity Specialization (Bac+4)'
        },
        org: 'ISEN Méditerranée — Toulon, France',
        details: {
          fr: 'Cours clés : sécurité réseau, systèmes Linux/Windows, cryptographie, gouvernance & projets DevSecOps.',
          en: 'Key coursework: network security, Linux/Windows systems, cryptography, governance & DevSecOps labs.'
        },
        badges: ['Cybersécurité', 'DevSecOps', 'Bac+4']
      },
      {
        type: 'work',
        period: 'Juin – Juil. 2026',
        periodEn: 'June – July 2026',
        title: {
          fr: 'Stage Sécurité Applicative',
          en: 'Application Security Intern'
        },
        org: 'Tribunal de 1ère Instance de Fès',
        details: {
          fr: 'Application web pour les peines alternatives (remplacement papier/Excel), base MySQL, RBAC, durcissement OWASP Top 10 et CI/CD GitHub Actions.',
          en: 'Built an alternative-sentencing web app replacing Excel/paper workflows, MySQL schema, RBAC, OWASP Top 10 hardening, and GitHub Actions CI/CD.'
        },
        badges: ['OWASP Top 10', 'RBAC', 'GitHub Actions']
      },
      {
        type: 'work',
        period: 'Juil. – Août 2025',
        periodEn: 'July – Aug. 2025',
        title: {
          fr: 'Stage Support IT & Réseaux',
          en: 'IT Support & Networking Intern'
        },
        org: 'Groupe Al Omrane',
        details: {
          fr: 'Support informatique L1 auprès des équipes et simulation d’architecture réseau d’entreprise sous Cisco Packet Tracer.',
          en: 'Delivered L1 IT support for staff and simulated enterprise network architectures in Cisco Packet Tracer.'
        },
        badges: ['Support L1', 'Packet Tracer', 'Réseaux']
      },
      {
        type: 'edu',
        period: '2023 – 2026',
        periodEn: '2023 – 2026',
        title: {
          fr: 'Tronc Commun & Classe Préparatoire Intégrée',
          en: 'Core Engineering & Integrated Preparatory Cycle'
        },
        org: 'Université Internationale de Rabat',
        details: {
          fr: 'Algorithmique, programmation, bases de données, architecture des ordinateurs, mathématiques appliquées et réseaux.',
          en: 'Algorithms, software engineering, databases, computer architecture, applied mathematics, and networking fundamentals.'
        },
        badges: ['Prépa intégrée', 'Algo & BDD', 'Systèmes']
      }
    ],
    certs: [
      {
        name: 'Introduction to Next-Generation Firewall (NGFW)',
        issuer: 'Fortinet (C2)',
        status: { fr: 'Obtenue', en: 'Completed' },
        done: true
      },
      {
        name: 'Introduction to Cybersecurity',
        issuer: 'Cisco Networking Academy',
        status: { fr: 'Obtenue', en: 'Completed' },
        done: true
      },
      {
        name: 'Ethical Hacker',
        issuer: 'Cisco Networking Academy',
        status: { fr: 'En cours', en: 'In Progress' },
        done: false
      }
    ],
    languages: [
      { name: { fr: 'Français', en: 'French' }, level: 'C1' },
      { name: { fr: 'Anglais', en: 'English' }, level: 'B2' },
      { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'Natif', en: 'Native' } }
    ]
  }
};
