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
    role: {
      fr: 'Étudiant Ingénieur — Cybersécurité, DevOps & DevSecOps',
      en: 'Engineering Student — Cybersecurity, DevOps & DevSecOps'
    },
    availability: {
      fr: 'Recherche stage 4–6 mois dès mai 2027',
      en: 'Seeking 4–6 month internship starting May 2027'
    },
    heroSummary: {
      fr: "Étudiant en 2ᵉ année du cycle ingénieur (Bac+4) à l'ISEN Méditerranée. Ce portfolio n'est pas un simple site statique : c'est un laboratoire DevSecOps auto-hébergé pensé comme une infrastructure de production (Docker durci, k3s, Terraform, CI/CD SAST/DAST et télémétrie SIEM Wazuh).",
      en: '2nd-year engineering student (Bac+4) specializing in Cybersecurity at ISEN Méditerranée. This portfolio is not a flat static resume: it is a self-hosted DevSecOps lab engineered with production-grade practices (hardened Docker, k3s, Terraform, SAST/DAST CI/CD, and Wazuh SIEM telemetry).'
    }
  },

  nav: {
    fr: {
      architecture: 'Architecture',
      projects: 'Projets',
      security: 'Posture DevSecOps',
      experience: 'Parcours',
      certifications: 'Certifications'
    },
    en: {
      architecture: 'Architecture',
      projects: 'Projects',
      security: 'DevSecOps Posture',
      experience: 'Experience',
      certifications: 'Certifications'
    }
  },

  architecture: {
    title: {
      fr: 'Architecture & Live Ops',
      en: 'Architecture & Live Ops'
    },
    subtitle: {
      fr: "Cliquez sur chaque nœud de l'infrastructure pour inspecter les choix d'architecture, les mesures de durcissement et les extraits de configuration de ce dépôt.",
      en: 'Click any infrastructure node to inspect architectural decisions, security hardening controls, and sanitized configuration snippets from this repository.'
    },
    nodes: [
      {
        id: 'visitor',
        step: '01',
        label: { fr: 'Visiteur / Recruteur', en: 'Visitor / Recruiter' },
        tech: 'HTTPS / TLS 1.3',
        zone: 'Internet',
        status: 'edge',
        summary: {
          fr: 'Le navigateur établit une connexion chiffrée HTTPS. Aucune IP directe du serveur d’origine n’est exposée publiquement.',
          en: 'The browser initiates an encrypted HTTPS session. No origin server IP is exposed publicly.'
        },
        hardening: {
          fr: [
            'Redirection forcée HTTP → HTTPS (HSTS)',
            'Protection contre le sniffing MIME et le clickjacking via en-têtes HTTP stricts',
            'Zéro traqueur tiers, zéro cookie publicitaire, zéro script externe non maîtrisé'
          ],
          en: [
            'Enforced HTTP → HTTPS redirect (HSTS)',
            'MIME-sniffing and clickjacking protection via strict HTTP response headers',
            'Zero third-party trackers, zero advertising cookies, zero untrusted external scripts'
          ]
        },
        snippetTitle: 'Response Security Policy (Preview)',
        snippet: `Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin`
      },
      {
        id: 'cloudflare',
        step: '02',
        label: { fr: 'Cloudflare WAF & Tunnel', en: 'Cloudflare WAF & Tunnel' },
        tech: 'Zero-Trust Edge',
        zone: 'DMZ / Edge',
        status: 'protected',
        summary: {
          fr: 'Filtrage DDoS, WAF managé et Cloudflare Tunnel (cloudflared) : le VPS n’a aucun port HTTP/HTTPS entrant ouvert sur Internet.',
          en: 'Managed WAF, DDoS mitigation, and Cloudflare Tunnel (cloudflared): the VPS keeps zero inbound HTTP/HTTPS ports open to the public Internet.'
        },
        hardening: {
          fr: [
            'Surface d’attaque réseau réduite : ports 80/443 fermés côté pare-feu VPS',
            'Rate limiting contre les scans automatisés et le brute-force applicatif',
            'Terminaison TLS moderne (TLS 1.2/1.3 uniquement)'
          ],
          en: [
            'Minimized network attack surface: ports 80/443 closed on the VPS firewall',
            'Rate limiting against automated scanners and application brute-force',
            'Modern TLS termination (TLS 1.2/1.3 only)'
          ]
        },
        snippetTitle: 'terraform/firewall.tf (Target Architecture)',
        snippet: `# Default-deny inbound policy; SSH restricted to admin CIDR
# Public web traffic enters via outbound Cloudflare Tunnel
resource "hcloud_firewall" "vps_fw" {
  name = "portfolio-default-deny"
  rule {
    direction  = "in"
    protocol   = "tcp"
    port       = "22"
    source_ips = [var.admin_cidr]
  }
}`
      },
      {
        id: 'ingress',
        step: '03',
        label: { fr: 'Ingress k3s (Traefik)', en: 'k3s Ingress (Traefik)' },
        tech: 'Kubernetes / k3s',
        zone: 'Cluster Control',
        status: 'isolated',
        summary: {
          fr: 'Routage interne dans un namespace dédié (portfolio) avec NetworkPolicy restrictive autorisant uniquement le flux Ingress → Pod.',
          en: 'Internal routing inside a dedicated namespace (portfolio) enforced by a restrictive NetworkPolicy allowing only Ingress → Pod traffic.'
        },
        hardening: {
          fr: [
            'Namespace dédié isolé des composants système',
            'NetworkPolicy deny-all par défaut en entrée et sortie',
            'Limitation de débit et headers de sécurité injectés au niveau de la passerelle'
          ],
          en: [
            'Dedicated namespace isolated from kube-system workloads',
            'Default-deny NetworkPolicy for both ingress and egress',
            'Rate limiting and security headers enforced at the gateway layer'
          ]
        },
        snippetTitle: 'k8s/networkpolicy.yaml (Target Architecture)',
        snippet: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: portfolio-allow-ingress
  namespace: portfolio
spec:
  podSelector:
    matchLabels:
      app: portfolio-web
  policyTypes: ["Ingress", "Egress"]
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system`
      },
      {
        id: 'container',
        step: '04',
        label: { fr: 'Conteneur Nginx Durci', en: 'Hardened Nginx Container' },
        tech: 'Non-Root / Read-Only',
        zone: 'Workload Pod',
        status: 'hardened',
        summary: {
          fr: 'Build multi-stage : Node compile les assets statiques, puis seul le binaire Nginx minimaliste non-root les sert en lecture seule.',
          en: 'Multi-stage build: Node compiles static assets, then only a minimal non-root Nginx image serves them with a read-only root filesystem.'
        },
        hardening: {
          fr: [
            'runAsNonRoot: true & allowPrivilegeEscalation: false',
            'readOnlyRootFilesystem: true (volumes tmpfs uniquement pour /var/cache/nginx et /var/run)',
            'Capabilities Linux toutes supprimées (drop: ["ALL"])'
          ],
          en: [
            'runAsNonRoot: true & allowPrivilegeEscalation: false',
            'readOnlyRootFilesystem: true (tmpfs mounts only for /var/cache/nginx and /var/run)',
            'All Linux capabilities dropped (drop: ["ALL"])'
          ]
        },
        snippetTitle: 'k8s/deployment.yaml (SecurityContext)',
        snippet: `securityContext:
  runAsNonRoot: true
  runAsUser: 101
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop: ["ALL"]`
      },
      {
        id: 'siem',
        step: '05',
        label: { fr: 'Pipeline Logs → Wazuh SIEM', en: 'Log Pipeline → Wazuh SIEM' },
        tech: 'Wazuh + Fail2ban',
        zone: 'SOC & Telemetry',
        status: 'monitored',
        summary: {
          fr: 'Les journaux Nginx, SSH et alertes Fail2ban/CrowdSec sont collectés par l’agent Wazuh pour détecter scans, brute-force et anomalies.',
          en: 'Nginx access/error logs, SSH auth logs, and Fail2ban/CrowdSec alerts are shipped by the Wazuh agent to detect scanners, brute-force, and anomalies.'
        },
        hardening: {
          fr: [
            'Aucune IP brute visiteur ni interface Wazuh exposée publiquement',
            'Corrélation automatique des tentatives 404/403 répétées et scans Nikto/Gobuster',
            'Rétention et journalisation structurée JSON côté serveur web'
          ],
          en: [
            'No raw visitor IPs or Wazuh dashboards ever exposed publicly',
            'Automated correlation for repeated 404/403 probes and scanner signatures',
            'Structured JSON access logging on the web server'
          ]
        },
        snippetTitle: 'security/wazuh-agent-localfile.conf',
        snippet: `<localfile>
  <log_format>json</log_format>
  <location>/var/log/nginx/access.json</location>
</localfile>
<localfile>
  <log_format>syslog</log_format>
  <location>/var/log/auth.log</location>
</localfile>`
      }
    ]
  },

  projects: {
    title: {
      fr: 'Projets Techniques & Labs',
      en: 'Technical Projects & Labs'
    },
    subtitle: {
      fr: 'Chaque projet est structuré selon une approche d’ingénierie : contexte, architecture, sécurité et retours d’expérience.',
      en: 'Each project is documented with an engineering lens: context, architecture, security controls, and key takeaways.'
    },
    tabs: {
      fr: {
        context: 'Contexte',
        architecture: 'Architecture',
        security: 'Sécurité',
        takeaways: 'Acquis'
      },
      en: {
        context: 'Context',
        architecture: 'Architecture',
        security: 'Security',
        takeaways: 'Takeaways'
      }
    },
    items: [
      {
        id: 'rust-osint',
        title: {
          fr: 'Moteur OSINT & SOCMINT sous Rust',
          en: 'OSINT & SOCMINT Engine in Rust'
        },
        badge: 'Rust • Axum • CLI',
        year: '2026',
        tags: ['Rust', 'Axum', 'OSINT', 'SOCMINT', 'CLI'],
        content: {
          fr: {
            context:
              "Développement d'un moteur d'investigation numérique (OSINT/SOCMINT) capable de collecter et corréler des données publiques depuis GitHub, LinkedIn et Instagram via une API HTTP et une interface CLI.",
            architecture:
              'Backend asynchrone écrit en Rust avec le framework Axum, découplé en modules d’extraction par plateforme et un binaire CLI pour l’automatisation et l’export structuré.',
            security:
              'Gestion stricte de la mémoire sans garbage collector (ownership Rust), limitation du périmètre aux données publiquement accessibles et validation des entrées utilisateur côté API.',
            takeaways:
              'Maîtrise de la programmation asynchrone en Rust (Tokio/Axum), gestion robuste des erreurs et structuration modulaire de parseurs.'
          },
          en: {
            context:
              'Built an OSINT/SOCMINT investigation engine to extract and correlate publicly available profile data across GitHub, LinkedIn, and Instagram via both an HTTP API and a CLI.',
            architecture:
              'Asynchronous Rust backend powered by Axum, organized into platform-specific extraction modules and a dedicated CLI binary for automated runs and structured output.',
            security:
              'Memory-safe execution guaranteed by Rust ownership rules, strict scoping to public data sources, and input validation on API endpoints.',
            takeaways:
              'Hands-on mastery of async Rust (Tokio/Axum), resilient error handling, and modular scraper/API design.'
          }
        }
      },
      {
        id: 'wazuh-soc',
        title: {
          fr: 'Mini SOC Home Lab (Wazuh SIEM)',
          en: 'Mini SOC Home Lab (Wazuh SIEM)'
        },
        badge: 'Wazuh • Ubuntu • Hydra',
        year: '2026',
        tags: ['Wazuh SIEM', 'SOC', 'Blue Team', 'SSH', 'Hydra'],
        content: {
          fr: {
            context:
              'Mise en place d’un environnement SOC miniature afin de pratiquer la détection d’intrusions et l’analyse de logs en conditions réalistes.',
            architecture:
              'Serveur Wazuh SIEM centralisant la télémétrie d’un agent déployé sur une machine cible Ubuntu Server, avec tableaux de bord d’alertes et règles de corrélation.',
            security:
              'Simulation contrôlée d’attaques par force brute SSH via Hydra pour valider le déclenchement des règles Wazuh, l’identification de l’IP source et l’escalade de sévérité.',
            takeaways:
              'Compréhension concrète du cycle de détection Blue Team : collecte d’événements, parsing des logs auth.log, corrélation et triage d’alertes.'
          },
          en: {
            context:
              'Built a miniature SOC environment to practice intrusion detection, log analysis, and alert triage under realistic attack conditions.',
            architecture:
              'Central Wazuh SIEM server ingesting telemetry from a Wazuh agent installed on a target Ubuntu Server VM, with custom rule monitoring.',
            security:
              'Simulated controlled SSH brute-force attacks using Hydra to verify Wazuh rule triggering, source IP attribution, and alert severity escalation.',
            takeaways:
              'Practical Blue Team detection workflow: log ingestion, auth.log decoding, rule correlation, and incident triage.'
          }
        }
      },
      {
        id: 'active-directory',
        title: {
          fr: 'Active Directory sous Windows Server',
          en: 'Active Directory on Windows Server'
        },
        badge: 'AD DS • GPO • RBAC',
        year: '2025',
        tags: ['Windows Server', 'Active Directory', 'IAM', 'Access Control'],
        content: {
          fr: {
            context:
              'Déploiement d’un annuaire d’entreprise complet sous Windows Server pour gérer centralement les identités, postes et droits d’accès.',
            architecture:
              'Contrôleur de domaine Active Directory (AD DS), DNS intégré, structuration en Unités d’Organisation (OU), utilisateurs et groupes de sécurité.',
            security:
              'Application du principe du moindre privilège via groupes de sécurité, stratégies de mots de passe et contrôle d’accès aux ressources partagées.',
            takeaways:
              'Maîtrise des fondamentaux IAM Windows, gestion des identités et compréhension des surfaces d’attaque AD classiques.'
          },
          en: {
            context:
              'Deployed an enterprise directory infrastructure on Windows Server to centrally manage identities, workstations, and access permissions.',
            architecture:
              'Active Directory Domain Services (AD DS) domain controller with integrated DNS, Organizational Units (OUs), user accounts, and security groups.',
            security:
              'Enforced least-privilege access control via security groups, password policies, and scoped permissions on shared resources.',
            takeaways:
              'Solid foundation in Windows IAM administration, identity lifecycle, and securing Active Directory boundaries.'
          }
        }
      },
      {
        id: 'mitm-lab',
        title: {
          fr: 'Simulation MITM en laboratoire isolé',
          en: 'MITM Simulation in Isolated Lab'
        },
        badge: 'Kali • Bettercap • ARP/DNS',
        year: '2025',
        tags: ['Kali Linux', 'Bettercap', 'ARP Spoofing', 'DNS Spoofing'],
        content: {
          fr: {
            context:
              'Étude pratique des attaques de type Man-in-the-Middle sur réseau local afin de comprendre comment le trafic non chiffré peut être intercepté et comment s’en protéger.',
            architecture:
              'Réseau virtuel isolé (host-only/internal) reliant une machine attaquante Kali Linux et une machine victime Windows.',
            security:
              'Exécution d’empoisonnement ARP et DNS spoofing avec Bettercap dans un périmètre strictement isolé, suivie de l’analyse des contre-mesures (DAI, DNSSEC, HTTPS/HSTS).',
            takeaways:
              'Compréhension approfondie des failles de couche 2/3, de la nécessité du chiffrement de bout en bout et de la détection d’anomalies ARP.'
          },
          en: {
            context:
              'Hands-on study of local network Man-in-the-Middle attacks to understand how unencrypted traffic can be intercepted and how to defend against it.',
            architecture:
              'Strictly isolated virtual network connecting a Kali Linux attacker VM and a Windows victim VM.',
            security:
              'Executed ARP poisoning and DNS spoofing with Bettercap inside the isolated lab, followed by evaluating countermeasures (DAI, DNSSEC, HTTPS/HSTS).',
            takeaways:
              'Deep understanding of Layer 2/3 spoofing mechanics, why end-to-end TLS matters, and how to detect ARP anomalies.'
          }
        }
      },
      {
        id: 'secure-network-lab',
        title: {
          fr: 'Architecture Réseau Sécurisée (Multi-VLAN)',
          en: 'Secure Network Architecture Lab'
        },
        badge: 'VLAN • OSPF • HTTPS/SFTP',
        year: '2025',
        tags: ['Multi-VLAN', 'OSPF', 'DNS', 'DHCP', 'SFTP'],
        content: {
          fr: {
            context:
              'Conception et simulation d’une infrastructure réseau d’entreprise segmentée reliant plusieurs services critiques avec routage dynamique.',
            architecture:
              'Topologie multi-VLAN avec routage inter-VLAN, protocole OSPF et déploiement de services réseau essentiels (HTTPS, DNS, DHCP, SFTP).',
            security:
              'Segmentation logique par VLAN pour cloisonner les flux, remplacement des protocoles en clair par HTTPS et SFTP, et contrôle des routes OSPF.',
            takeaways:
              'Capacité à concevoir une architecture réseau segmentée de bout en bout en intégrant la sécurité dès la conception.'
          },
          en: {
            context:
              'Designed and simulated a segmented enterprise network infrastructure connecting multiple core services with dynamic routing.',
            architecture:
              'Multi-VLAN topology with inter-VLAN routing, OSPF dynamic routing, and core infrastructure services (HTTPS, DNS, DHCP, SFTP).',
            security:
              'Logical network segmentation via VLANs to isolate traffic, encrypted service protocols (HTTPS, SFTP) instead of cleartext alternatives.',
            takeaways:
              'Ability to architect segmented networks end-to-end with security-by-design principles.'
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
      fr: 'Chaque modification du code ou de l’infrastructure est conçue pour passer par une chaîne de contrôle automatisée avant déploiement.',
      en: 'Every code or infrastructure change is designed to pass through an automated security verification pipeline before deployment.'
    },
    workflowUrl:
      'https://github.com/MM123FS/devsecops-portfolio/actions/workflows/devsecops.yml',
    pipelineStages: [
      {
        name: 'Gitleaks',
        type: 'Secret Scanning',
        status: 'Active CI',
        desc: {
          fr: 'Détection de clés API, tokens et secrets dans l’historique Git avant tout build.',
          en: 'Scans Git commits and history for leaked API keys, tokens, and credentials.'
        }
      },
      {
        name: 'Semgrep',
        type: 'SAST',
        status: 'Active CI',
        desc: {
          fr: 'Analyse statique du code JavaScript/React pour prévenir XSS, injections et mauvaises pratiques.',
          en: 'Static application security testing on JS/React code to catch XSS and unsafe patterns.'
        }
      },
      {
        name: 'Trivy',
        type: 'IaC & Container',
        status: 'Active CI',
        desc: {
          fr: 'Scan des manifestes Terraform, Kubernetes, du Dockerfile et de l’image finale contre les CVE.',
          en: 'Scans Terraform, Kubernetes manifests, Dockerfile, and built container images for CVEs & misconfigs.'
        }
      },
      {
        name: 'OWASP ZAP',
        type: 'DAST',
        status: 'Active CI',
        desc: {
          fr: 'Test dynamique automatisé (Baseline Scan) contre le conteneur Nginx durci.',
          en: 'Automated Dynamic Application Security Testing (Baseline Scan) against the hardened Nginx container.'
        }
      }
    ],
    badgesNote: {
      fr: 'Pipeline GitHub Actions actif sur chaque push vers main (aucune image externe chargée par le navigateur pour préserver une CSP stricte). Cliquez sur un contrôle pour inspecter les exécutions en direct.',
      en: 'Live GitHub Actions pipeline running on every push to main (no external badge images loaded in the browser to keep CSP strict). Click any check to view live workflow runs.'
    },
    headers: [
      {
        name: 'Content-Security-Policy',
        value:
          "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        purpose: {
          fr: 'CSP stricte sans unsafe-inline : bloque XSS, scripts tiers et intégration en iframe.',
          en: 'Strict CSP with no unsafe-inline: blocks XSS, third-party scripts, and framing.'
        }
      },
      {
        name: 'Strict-Transport-Security',
        value: 'max-age=31536000; includeSubDomains',
        purpose: {
          fr: 'Impose HTTPS auprès du navigateur pour prévenir le downgrade SSL.',
          en: 'Enforces HTTPS connections to prevent protocol downgrade attacks.'
        }
      },
      {
        name: 'X-Frame-Options',
        value: 'DENY',
        purpose: {
          fr: 'Empêche le clickjacking en interdisant l’affichage dans une frame.',
          en: 'Prevents clickjacking by disallowing framing.'
        }
      },
      {
        name: 'X-Content-Type-Options',
        value: 'nosniff',
        purpose: {
          fr: 'Empêche le navigateur d’interpréter un fichier sous un autre type MIME.',
          en: 'Stops MIME-type sniffing attacks.'
        }
      },
      {
        name: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
        purpose: {
          fr: 'Limite les informations d’URL transmises lors de la navigation externe.',
          en: 'Restricts referrer URL leakage on cross-origin navigation.'
        }
      },
      {
        name: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        purpose: {
          fr: 'Désactive les API navigateur inutilisées par le portfolio.',
          en: 'Disables browser hardware/API capabilities not used by this site.'
        }
      },
      {
        name: 'Cross-Origin-Opener-Policy',
        value: 'same-origin',
        purpose: {
          fr: 'Isole le contexte de navigation contre les attaques inter-origines.',
          en: 'Isolates the browsing context group from cross-origin documents.'
        }
      },
      {
        name: 'Cross-Origin-Resource-Policy',
        value: 'same-origin',
        purpose: {
          fr: 'Empêche les sites tiers de charger directement les ressources statiques.',
          en: 'Prevents cross-origin sites from embedding static resources.'
        }
      }
    ]
  },

  experience: {
    title: {
      fr: 'Expériences & Formation',
      en: 'Experience & Education'
    },
    workLabel: { fr: 'Expériences Professionnelles', en: 'Professional Experience' },
    eduLabel: { fr: 'Formation Académique', en: 'Education' },
    work: [
      {
        role: {
          fr: 'Stage Sécurité Applicative',
          en: 'Application Security Intern'
        },
        org: 'Tribunal de 1ère Instance de Fès',
        period: { fr: 'Juin – Juillet 2026', en: 'June – July 2026' },
        highlights: {
          fr: [
            'Conception d’une application web dédiée aux peines alternatives en remplacement de processus papier/Excel.',
            'Modélisation de base de données MySQL et implémentation d’un contrôle d’accès par rôles (RBAC).',
            'Durcissement applicatif aligné OWASP Top 10 et automatisation CI/CD via GitHub Actions.'
          ],
          en: [
            'Built a web application for alternative sentencing management, replacing manual Excel and paper workflows.',
            'Designed the MySQL database schema and implemented Role-Based Access Control (RBAC).',
            'Applied OWASP Top 10 security hardening and set up CI/CD automation with GitHub Actions.'
          ]
        }
      },
      {
        role: {
          fr: 'Stage Support IT & Réseaux',
          en: 'IT Support & Networking Intern'
        },
        org: 'Groupe Al Omrane',
        period: { fr: 'Juillet – Août 2025', en: 'July – August 2025' },
        highlights: {
          fr: [
            'Support informatique de niveau 1 (L1) auprès des utilisateurs et diagnostic matériel/logiciel.',
            'Simulation d’architecture réseau d’entreprise sous Cisco Packet Tracer.'
          ],
          en: [
            'Delivered Level 1 (L1) IT support and hardware/software troubleshooting for staff.',
            'Simulated enterprise network architecture topologies in Cisco Packet Tracer.'
          ]
        }
      }
    ],
    education: [
      {
        degree: {
          fr: 'Cycle Ingénieur — Spécialisation Cybersécurité (Bac+4)',
          en: 'Engineering Degree — Cybersecurity Specialization (Bac+4)'
        },
        school: 'ISEN Méditerranée — Toulon, France',
        period: { fr: '2026 – Présent', en: '2026 – Present' }
      },
      {
        degree: {
          fr: 'Tronc Commun & Classe Préparatoire Intégrée',
          en: 'Core Engineering & Integrated Preparatory Cycle'
        },
        school: 'Université Internationale de Rabat',
        period: '2023 – 2026'
      }
    ]
  },

  certifications: {
    title: {
      fr: 'Certifications & Langues',
      en: 'Certifications & Languages'
    },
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
