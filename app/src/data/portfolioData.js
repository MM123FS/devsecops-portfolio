export const ROLE_IDS = ['devsecops', 'cyber', 'cloud'];

export const portfolioData = {
  profile: {
    name: 'Mohammed Mouhssine',
    headline: {
      fr: 'Étudiant en Cybersécurité',
      en: 'Cybersecurity Student'
    },
    location: 'Toulon, France',
    phone: '06 89 22 91 86',
    email: 'mohammedmouhssine95@gmail.com',
    github: 'https://github.com/MM123FS',
    githubHandle: 'github.com/MM123FS',
    linkedin: 'https://www.linkedin.com/in/mohammed-mouhssine123',
    linkedinHandle: 'linkedin.com/in/mohammed-mouhssine123',
    availability: {
      fr: 'Stage dès mai 2027 | Alternance dès sept. 2027',
      en: 'Internship May 2027 | Apprenticeship Sept 2027'
    },
    rhythm: {
      fr: 'Alternance : 2 sem. entreprise / 1 sem. école',
      en: 'Rhythm: 2 weeks company / 1 week school'
    },
    liveLab: {
      fr: 'Lab Auto-Hébergé · VPS Durci',
      en: 'Self-Hosted Hardened VPS'
    },
    cvPdfPath: '/Mohammed_Mouhssine_CV.pdf',
    bio: {
      fr: "Étudiant en 2ᵉ année du cycle ingénieur (Bac+4), spécialisé en Cybersécurité à l’ISEN Méditerranée (Toulon). Passionné par la sécurisation des infrastructures de bout en bout, j’allie une approche défensive (détection SIEM Wazuh, durcissement Linux/conteneurs, défense en profondeur) à une curiosité offensive (labs Kali Linux, Hydra, Bettercap, OSINT sous Rust). J’ai conçu ce portfolio lui-même comme un laboratoire de production auto-hébergé avec conteneur non-root, pare-feu en couches et pipeline CI/CD automatisé. Rigoureux, curieux et autonome, je recherche un stage dès mai 2027 ou une alternance dès septembre 2027 en cybersécurité (défense ou pentest), DevOps ou DevSecOps.",
      en: '2nd-year engineering student (Bac+4) specializing in Cybersecurity at ISEN Méditerranée (Toulon, France). Passionate about securing systems end-to-end, I combine Blue Team defense (Wazuh SIEM detection, Linux/container hardening, defense in depth) with hands-on offensive practice (Kali Linux, Hydra, Bettercap, Rust OSINT). I built this portfolio as a self-hosted production-style lab featuring a non-root container, layered firewalls, and an automated DevSecOps CI/CD pipeline. Rigorous, curious, and autonomous, I am seeking an internship starting May 2027 or an apprenticeship starting September 2027 in Cybersecurity (Blue/Red), DevOps, or DevSecOps.'
    }
  },

  roles: {
    devsecops: {
      id: 'devsecops',
      label: { fr: 'DevSecOps', en: 'DevSecOps' }
    },
    cyber: {
      id: 'cyber',
      label: { fr: 'Security Engineering', en: 'Security Engineering' }
    },
    cloud: {
      id: 'cloud',
      label: { fr: 'Cloud Infrastructure', en: 'Cloud Infrastructure' }
    }
  },

  nav: [
    { id: 'hero', fr: 'Accueil', en: 'Home' },
    { id: 'stack', fr: 'Stack', en: 'Stack' },
    { id: 'formations', fr: 'Formations', en: 'Education' },
    { id: 'internships', fr: 'Stages', en: 'Internships' },
    { id: 'cv', fr: 'CV', en: 'Resume' },
    { id: 'projects', fr: 'Projets', en: 'Projects' },
    { id: 'bts', fr: 'Infra', en: 'Infra' }
  ],

  techStack: {
    title: {
      fr: 'Stack Technique Interactive',
      en: 'Interactive Tech Stack'
    },
    subtitle: {
      fr: 'Cliquez sur une technologie pour filtrer instantanément les projets qui l’utilisent.',
      en: 'Click any tool logo to highlight matching projects and jump directly to the filtered list.'
    },
    core: [
      { id: 'Docker', category: 'DevSecOps', featured: true },
      { id: 'Terraform', category: 'IaC', featured: true },
      { id: 'Wazuh', category: 'SIEM', featured: true },
      { id: 'Kubernetes', category: 'Orchestration', featured: true },
      { id: 'Ubuntu', category: 'OS', featured: false },
      { id: 'Nginx', category: 'Web / Proxy', featured: false },
      { id: 'GitHub Actions', category: 'CI/CD', featured: false },
      { id: 'Trivy', category: 'Scanner', featured: false },
      { id: 'Rust', category: 'Backend', featured: false },
      { id: 'Kali Linux', category: 'Offensive', featured: false },
      { id: 'MySQL', category: 'Database', featured: false },
      { id: 'Python', category: 'Scripting', featured: false },
      { id: 'Git', category: 'VCS', featured: false }
    ]
  },

  formations: {
    title: {
      fr: 'Formations & Certifications',
      en: 'Education & Certifications'
    },
    subtitle: {
      fr: 'Parcours académique, expériences en entreprise et certifications sécurité. Cliquez sur un élément pour afficher les modules clés.',
      en: 'Academic degrees, internships, and security certifications. Click any entry to expand key modules.'
    },
    items: [
      {
        id: 'isen',
        kind: 'edu',
        period: '2026 – Présent',
        periodEn: '2026 – Present',
        title: {
          fr: '2ᵉ année cycle d’ingénieur (Bac+4) — Option Cybersécurité',
          en: '2nd-Year Engineering Degree (Bac+4) — Cybersecurity'
        },
        org: 'ISEN Méditerranée — Toulon, France',
        modules: {
          fr: [
            'Sécurité réseau, architectures pare-feu & segmentation VLAN',
            'Sécurité applicative, OWASP Top 10 & développement sécurisé',
            'Administration Linux/Windows, Active Directory & détection SIEM',
            'Projets DevSecOps (Docker, k3s, Terraform, CI/CD automatisée)'
          ],
          en: [
            'Network security, firewall architectures & VLAN segmentation',
            'Application security, OWASP Top 10 & secure coding',
            'Linux/Windows administration, Active Directory & SIEM detection',
            'DevSecOps labs (Docker, k3s, Terraform, automated CI/CD)'
          ]
        }
      },
      {
        id: 'tribunal',
        kind: 'exp',
        period: 'Juin – Juil. 2026',
        periodEn: 'June – July 2026',
        title: {
          fr: 'Stage Sécurité Applicative — Application des peines alternatives',
          en: 'Application Security Intern — Alternative Sentencing Platform'
        },
        org: 'Tribunal de 1ère Instance — Fès',
        modules: {
          fr: [
            'Conception d’une application web remplaçant les suivis papier/Excel (≈ 210 h)',
            'Authentification renforcée, RBAC et bonnes pratiques OWASP Top 10',
            'Base de données MySQL et automatisation CI/CD via GitHub Actions'
          ],
          en: [
            'Built a web application replacing paper/Excel tracking (~210 h)',
            'Hardened authentication, RBAC, and OWASP Top 10 controls',
            'MySQL database design and GitHub Actions CI/CD automation'
          ]
        }
      },
      {
        id: 'alomrane',
        kind: 'exp',
        period: 'Juil. – Août 2025',
        periodEn: 'July – Aug. 2025',
        title: {
          fr: 'Stage Support IT & Réseaux',
          en: 'IT Support & Networking Intern'
        },
        org: 'Groupe Al Omrane — Fès',
        modules: {
          fr: [
            'Support informatique de niveau 1 (assistance utilisateurs, maintenance des postes)',
            'Conception et simulation de l’architecture réseau sous Cisco Packet Tracer'
          ],
          en: [
            'Level 1 IT support (user troubleshooting, workstation maintenance)',
            'Enterprise network architecture simulation in Cisco Packet Tracer'
          ]
        }
      },
      {
        id: 'uir',
        kind: 'edu',
        period: '2023 – 2026',
        periodEn: '2023 – 2026',
        title: {
          fr: 'Tronc commun cycle ingénieur & Prépa intégrée',
          en: 'Core Engineering & Integrated Preparatory Cycle'
        },
        org: 'Université Internationale de Rabat — School of Computer Science',
        modules: {
          fr: [
            '3ᵉ année (2025–2026) : Tronc commun cycle d’ingénieur',
            '1ʳᵉ & 2ᵉ année (2023–2025) : Cycle préparatoire intégré',
            'Algorithmique, C, Java, Python, PHP, SQL, systèmes & réseaux'
          ],
          en: [
            'Year 3 (2025–2026): Core engineering cycle',
            'Years 1–2 (2023–2025): Integrated preparatory cycle',
            'Algorithms, C, Java, Python, PHP, SQL, systems & networking'
          ]
        }
      },
      {
        id: 'bac',
        kind: 'edu',
        period: '2022 – 2023',
        periodEn: '2022 – 2023',
        title: {
          fr: 'Baccalauréat Sciences Physiques',
          en: 'Scientific Baccalaureate (Physics)'
        },
        org: 'Groupe Scolaire Hamilton — Fès',
        modules: {
          fr: ['Fondamentaux scientifiques, mathématiques et physique appliquée.'],
          en: ['Foundations in mathematics, physics, and analytical reasoning.']
        }
      }
    ],
    certs: [
      {
        name: 'Introduction to Next-Generation Firewall (NGFW)',
        issuer: 'Fortinet (C2)',
        brand: 'Fortinet',
        done: true,
        status: { fr: 'Obtenue', en: 'Completed' }
      },
      {
        name: 'Introduction to Cybersecurity',
        issuer: 'Cisco Networking Academy',
        brand: 'Cisco',
        done: true,
        status: { fr: 'Obtenue', en: 'Completed' }
      },
      {
        name: 'Ethical Hacker',
        issuer: 'Cisco Networking Academy',
        brand: 'Cisco',
        done: false,
        status: { fr: 'En cours', en: 'In Progress' }
      }
    ],
    languages: [
      { name: { fr: 'Français', en: 'French' }, level: 'C1' },
      { name: { fr: 'Anglais', en: 'English' }, level: 'C1' },
      { name: { fr: 'Arabe', en: 'Arabic' }, level: 'Native' }
    ],
    volunteering: [
      { org: 'Rotaract Club UIR', period: '2025 – 2026', role: { fr: 'Membre actif — actions associatives', en: 'Active member — community initiatives' } },
      { org: 'Ambassador Club UIR', period: '2025 – 2026', role: { fr: 'Organisateur — logistique événements', en: 'Organizer — event logistics' } }
    ]
  },

  cvSection: {
    title: {
      fr: 'CV / Resume',
      en: 'CV / Resume'
    },
    subtitle: {
      fr: 'Aperçu interactif instantané ou téléchargement direct en PDF (stage mai 2027 · alternance septembre 2027).',
      en: 'Instant interactive resume preview or direct one-click PDF download (May 2027 internship · Sept 2027 apprenticeship).'
    },
    previewBtn: { fr: 'Aperçu interactif', en: 'Interactive Preview' },
    downloadBtn: { fr: 'Télécharger PDF', en: 'Download PDF' },
    skillsGroups: [
      { label: { fr: 'Sécurité offensive', en: 'Offensive Security' }, items: ['Kali Linux', 'Metasploit', 'Recon-ng', 'Bettercap', 'Hydra', 'ARP/DNS Spoofing'] },
      { label: { fr: 'Sécurité défensive', en: 'Defensive Security' }, items: ['Wazuh SIEM', 'Fail2ban', 'IPS/IDS', 'Firewall', 'OWASP Top 10'] },
      { label: { fr: 'DevSecOps & Cloud', en: 'DevSecOps & Cloud' }, items: ['Docker', 'Kubernetes (k3s)', 'Terraform', 'GitHub Actions', 'Trivy', 'Semgrep', 'OCI'] },
      { label: { fr: 'Réseaux & Dev', en: 'Network & Dev' }, items: ['OSPF', 'VLAN', 'Packet Tracer', 'Active Directory', 'Rust', 'Python', 'Java', 'C', 'PHP', 'MySQL'] }
    ]
  },

  projects: {
    title: {
      fr: 'Projets',
      en: 'Projects'
    },
    subtitle: {
      fr: 'Uniquement mes réalisations techniques concrètes — filtrables par rôle ou par outil de la stack.',
      en: 'Pure focus on real technical builds — filterable by role lens or clicked tech-stack logo.'
    },
    items: [
      {
        id: 'devsecops-portfolio-lab',
        year: '2026',
        duration: 'Live',
        roles: ['devsecops', 'cloud', 'cyber'],
        roleOrder: { devsecops: 1, cloud: 1, cyber: 2 },
        tech: ['Docker', 'Terraform', 'Kubernetes', 'Wazuh', 'Ubuntu', 'Nginx', 'GitHub Actions', 'Trivy'],
        github: 'https://github.com/MM123FS/devsecops-portfolio',
        terminal: `$ curl -sI https://<portfolio-host>/.env
HTTP/1.1 404 Not Found
Server: nginx
X-Frame-Options: DENY
# -> Wazuh Rule 100101 [T1595.002]`,
        title: {
          fr: 'Portfolio Lab DevSecOps Auto-Hébergé',
          en: 'Self-Hosted DevSecOps Portfolio Lab'
        },
        problem: {
          fr: 'Prouver concrètement des compétences DevSecOps au-delà d’un simple CV statique.',
          en: 'Prove real DevSecOps engineering skills beyond a flat static resume.'
        },
        outcome: {
          fr: 'Cluster k3s + Traefik & cert-manager (HTTPS auto), conteneur non-root (UID 101), CI/CD 5/5 verte, Terraform GitOps et Wazuh SIEM privé.',
          en: 'Live k3s + Traefik & cert-manager (auto HTTPS), non-root Nginx (UID 101), 5/5 green CI/CD, GitOps Terraform, and private Wazuh SIEM.'
        },
        details: {
          fr: 'Build multi-stage (Node → nginx-unprivileged), read-only FS, cap_drop ALL, k3s (PSA restricted, NetworkPolicy zéro egress, Traefik + cert-manager Let’s Encrypt), pipeline Terraform avec state distant, Fail2ban et règles Wazuh MITRE ATT&CK privées.',
          en: 'Multi-stage build (Node → nginx-unprivileged), read-only FS, cap_drop ALL, k3s (PSA restricted, zero-egress NetworkPolicy, Traefik + cert-manager Let’s Encrypt), remote-state Terraform pipeline, Fail2ban, and private MITRE-mapped Wazuh rules.'
        }
      },
      {
        id: 'wazuh-soc',
        year: '2026',
        duration: '36 h',
        roles: ['cyber', 'devsecops', 'cloud'],
        roleOrder: { devsecops: 2, cloud: 3, cyber: 1 },
        tech: ['Wazuh', 'Ubuntu', 'Kali Linux', 'Git'],
        github: 'https://github.com/MM123FS/script-mini-home-lab-siem-wazuh',
        terminal: `$ hydra -l ubuntu -P rockyou.txt ssh://target
[22][ssh] attempts detected
[WAZUH] Rule 5763 -> SSH brute force alert!`,
        title: {
          fr: 'Mini SOC Home Lab (Wazuh SIEM)',
          en: 'Mini SOC Home Lab (Wazuh SIEM)'
        },
        problem: {
          fr: 'Pratiquer la détection d’intrusions Blue Team et le triage d’alertes en conditions réelles.',
          en: 'Practice Blue Team intrusion detection and alert triage under realistic attacks.'
        },
        outcome: {
          fr: 'Détection fiable d’attaques brute-force SSH (Hydra depuis Kali) sur agent Ubuntu.',
          en: 'Reliable detection of Kali Hydra SSH brute-force attacks against an Ubuntu agent.'
        },
        details: {
          fr: 'Déploiement d’un serveur Wazuh, enrôlement d’un agent Ubuntu, simulation contrôlée de force brute SSH via Hydra depuis Kali Linux et analyse des alertes générées.',
          en: 'Deployed a Wazuh manager, enrolled an Ubuntu agent, simulated SSH brute force with Hydra from Kali Linux, and triaged triggered SIEM alerts.'
        }
      },
      {
        id: 'peines-alternatives',
        year: '2026',
        duration: '≈ 210 h',
        roles: ['devsecops', 'cyber'],
        roleOrder: { devsecops: 3, cloud: 4, cyber: 3 },
        tech: ['MySQL', 'GitHub Actions', 'Git'],
        terminal: `[RBAC] role=magistrate -> 200 OK
[RBAC] role=viewer     -> 403 Forbidden
[CI]   GitHub Actions  -> OWASP checks passed`,
        title: {
          fr: 'Application Web Sécurisée — Peines Alternatives',
          en: 'Secure Web App — Alternative Sentencing'
        },
        problem: {
          fr: 'Remplacer un suivi judiciaire manuel (Excel/papier) par une plateforme web fiable et contrôlée.',
          en: 'Replace manual court Excel/paper workflows with a controlled web platform.'
        },
        outcome: {
          fr: 'Authentification renforcée, RBAC, durcissement OWASP Top 10 et CI/CD GitHub Actions (Tribunal de Fès).',
          en: 'Hardened auth, RBAC, OWASP Top 10 controls, and GitHub Actions CI/CD (Court of Fez).'
        },
        details: {
          fr: 'Stage sécurité applicative (1 mois et 2 semaines) au Tribunal de 1ère Instance de Fès : modélisation MySQL, contrôle d’accès par rôles et pipeline CI/CD automatisé.',
          en: 'Application security internship at the Court of First Instance of Fez: MySQL schema design, role-based access control, and automated CI/CD pipeline.'
        }
      },
      {
        id: 'rust-osint',
        year: '2026',
        duration: 'En cours',
        roles: ['cyber', 'devsecops'],
        roleOrder: { devsecops: 4, cloud: 5, cyber: 2 },
        tech: ['Rust', 'Git'],
        terminal: `$ cargo run -- --target github:MM123FS
[+] Collecting public profile metadata...
[+] Output exported cleanly (JSON)`,
        title: {
          fr: 'Moteur OSINT & SOCMINT sous Rust',
          en: 'OSINT & SOCMINT Engine in Rust'
        },
        problem: {
          fr: 'Automatiser la collecte et corrélation d’informations publiques multi-plateformes.',
          en: 'Automate extraction and correlation of public profile intelligence.'
        },
        outcome: {
          fr: 'Backend asynchrone Rust/Axum + CLI ciblant GitHub, LinkedIn et Instagram (sources publiques).',
          en: 'Async Rust/Axum backend + CLI targeting public GitHub, LinkedIn & Instagram data.'
        },
        details: {
          fr: 'Architecture modulaire en Rust garantissant la sécurité mémoire, validation stricte des entrées API et export structuré.',
          en: 'Modular Rust architecture with memory-safety guarantees, strict API input validation, and structured output export.'
        }
      },
      {
        id: 'mitm-lab',
        year: '2025',
        duration: '≈ 16 h',
        roles: ['cyber'],
        roleOrder: { devsecops: 6, cloud: 6, cyber: 4 },
        tech: ['Kali Linux'],
        terminal: `bettercap> net.probe on
bettercap> set arp.spoof.fullduplex true
bettercap> arp.spoof on   # isolated lab only`,
        title: {
          fr: 'Simulation MITM en Environnement Isolé',
          en: 'Isolated MITM Attack Simulation'
        },
        problem: {
          fr: 'Comprendre concrètement l’interception de trafic non chiffré sur un LAN (couches 2/3).',
          en: 'Understand Layer 2/3 interception mechanics against unencrypted LAN traffic.'
        },
        outcome: {
          fr: 'Tests ARP/DNS spoofing sous Bettercap (Kali + VM Windows) et analyse des défenses (DAI, DNSSEC, HTTPS).',
          en: 'Controlled Bettercap ARP/DNS spoofing lab plus DAI, DNSSEC & HTTPS mitigation analysis.'
        },
        details: {
          fr: 'Réseau virtuel strictement isolé sans accès Internet, reproductible pour démontrer pourquoi TLS/HSTS et la sécurité L2 sont indispensables.',
          en: 'Strictly isolated virtual lab with no external bridge demonstrating why TLS/HSTS and Layer-2 protections are essential.'
        }
      },
      {
        id: 'active-directory',
        year: '2026',
        duration: '10 h',
        roles: ['cloud', 'cyber'],
        roleOrder: { devsecops: 5, cloud: 2, cyber: 5 },
        tech: [],
        terminal: `> Get-ADDomain | Select DNSRoot,DomainMode
> New-ADOrganizationalUnit -Name "Security"
> Add-ADGroupMember -Identity "SecOps"`,
        title: {
          fr: 'Active Directory sous Windows Server',
          en: 'Active Directory on Windows Server'
        },
        problem: {
          fr: 'Centraliser identités, postes et droits d’accès selon le principe du moindre privilège.',
          en: 'Centralize enterprise identities, machines, and least-privilege permissions.'
        },
        outcome: {
          fr: 'Domaine AD DS opérationnel avec DNS intégré, OU et groupes de sécurité cloisonnés.',
          en: 'Working AD DS domain with integrated DNS, OUs, and scoped security groups.'
        },
        details: {
          fr: 'Mise en place complète d’un contrôleur de domaine Windows Server pour pratiquer l’administration IAM et les frontières de sécurité AD.',
          en: 'Full Windows Server domain controller lab practicing IAM administration and AD security boundaries.'
        }
      },
      {
        id: 'secure-network-lab',
        year: '2025',
        duration: 'Lab',
        roles: ['cloud', 'cyber'],
        roleOrder: { devsecops: 7, cloud: 2, cyber: 6 },
        tech: ['Nginx'],
        terminal: `VLAN 10 (Admin)  --OSPF-->  VLAN 20 (DMZ)
[ALLOW] HTTPS / DNS / DHCP / SFTP
[DENY]  Cleartext HTTP / FTP / Telnet`,
        title: {
          fr: 'Architecture Réseau Sécurisée Multi-VLAN',
          en: 'Secure Multi-VLAN Network Architecture'
        },
        problem: {
          fr: 'Éliminer les réseaux plats et les protocoles de transfert en clair.',
          en: 'Eliminate flat-network lateral exposure and cleartext protocols.'
        },
        outcome: {
          fr: 'Topologie multi-VLAN avec routage OSPF et services chiffrés (HTTPS, DNS, DHCP, SFTP).',
          en: 'Segmented multi-VLAN topology with OSPF routing and HTTPS/DNS/DHCP/SFTP.'
        },
        details: {
          fr: 'Segmentation logique par VLAN, routage dynamique OSPF et durcissement des services essentiels.',
          en: 'Logical VLAN traffic segmentation, OSPF dynamic routing, and hardened core services.'
        }
      },
      {
        id: 'ocean-hackathon',
        year: '2026',
        duration: '48 h',
        roles: ['devsecops'],
        roleOrder: { devsecops: 8, cloud: 7, cyber: 7 },
        tech: ['Python', 'Git'],
        terminal: `[HACKATHON] 48h sprint · ~10 teammates
[+] Loggerhead turtle awareness app
[+] Interactive mini-games delivered`,
        title: {
          fr: 'Ocean Hackathon 2026',
          en: 'Ocean Hackathon 2026'
        },
        problem: {
          fr: 'Sensibiliser un large public à la protection de la tortue caouanne en 48 h.',
          en: 'Raise public awareness around loggerhead turtle conservation in 48 hours.'
        },
        outcome: {
          fr: 'Livraison en équipe (~10 personnes) d’une expérience éducative avec mini-jeux interactifs.',
          en: 'Shipped an interactive awareness experience with mini-games in a ~10-person team.'
        },
        details: {
          fr: 'Sprint collaboratif intense axé sur le travail en équipe, la conception rapide et la présentation devant jury.',
          en: 'Fast-paced collaborative sprint focused on teamwork, rapid delivery, and pitching.'
        }
      }
    ]
  },

  bts: {
    title: {
      fr: 'Infrastructure Backend & Sécurité du Portfolio',
      en: 'Backend Infrastructure Behind This Portfolio'
    },
    subtitle: {
      fr: 'Vue d’ensemble de l’architecture sécurisée servant cette page (IP publique et détails sensibles volontairement masqués).',
      en: 'Overview of the hardened architecture serving this page (public IP and sensitive infrastructure details intentionally redacted).'
    },
    nodes: [
      {
        id: 'edge',
        step: '01',
        title: 'Cloud Perimeter (IaC)',
        sub: 'Default-deny NSG · Terraform',
        detail: {
          fr: 'Pare-feu cloud défini en Terraform (terraform/network.tf) avec state distant chiffré et pipeline GitHub Actions dédié (fmt, validate, plan). Accès SSH restreint à admin_cidr (refuse 0.0.0.0/0).',
          en: 'Cloud firewall defined in Terraform (terraform/network.tf) with remote encrypted state and a dedicated GitHub Actions pipeline (fmt, validate, plan). SSH restricted to admin_cidr (rejects 0.0.0.0/0).'
        },
        command: 'terraform fmt -check && terraform validate'
      },
      {
        id: 'host',
        step: '02',
        title: 'Ubuntu 24.04 + Fail2ban',
        sub: 'iptables · IPS active',
        detail: {
          fr: 'Double pare-feu OS (iptables) + Fail2ban surveillant auth.log et access.json pour bannir automatiquement les IP abusives (2 h).',
          en: 'OS-level iptables plus Fail2ban jails watching auth.log and access.json to automatically ban repeat scanners for 2 hours.'
        },
        command: 'sudo fail2ban-client status nginx-probes'
      },
      {
        id: 'docker',
        step: '03',
        title: 'k3s + Traefik + Nginx',
        sub: 'TLS auto · UID 101 · 0 egress',
        detail: {
          fr: 'Traefik termine HTTPS/TLS via cert-manager (Let’s Encrypt auto-renouvelé) et route vers le pod Nginx non-root (UID 101, read-only FS, cap_drop ALL, PSA restricted, NetworkPolicy zéro egress).',
          en: 'Traefik terminates HTTPS/TLS via cert-manager (auto-renewed Let’s Encrypt) and routes to the non-root Nginx pod (UID 101, read-only FS, cap_drop ALL, PSA restricted, zero-egress NetworkPolicy).'
        },
        command: 'sudo k3s kubectl -n portfolio get pods,certificate,networkpolicy'
      },
      {
        id: 'cicd',
        step: '04',
        title: 'GitHub Actions CI/CD',
        sub: '5/5 security gates green',
        detail: {
          fr: 'Chaque push exécute Gitleaks (historique complet + --redact), Semgrep SAST, npm audit + Vite build, Trivy (FS/IaC/Image), assertions runtime et OWASP ZAP (0 FAIL / 65 PASS).',
          en: 'Every push runs Gitleaks (full history + --redact), Semgrep SAST, npm audit + Vite build, Trivy (FS/IaC/Image), runtime checks, and OWASP ZAP (0 FAIL / 65 PASS).'
        },
        command: 'curl -sI https://<portfolio-host>/'
      },
      {
        id: 'siem',
        step: '05',
        title: 'Wazuh SIEM (Private)',
        sub: 'Internal only · SSH tunnel',
        detail: {
          fr: 'Logs Nginx JSON, SSH et Fail2ban montés en lecture seule (:ro). Règles perso 100101–100105 mappées MITRE ATT&CK. Dashboard strictement privé et invisible depuis Internet (aucun port exposé).',
          en: 'Nginx JSON, SSH, and Fail2ban logs bind-mounted read-only (:ro). Custom rules 100101–100105 mapped to MITRE ATT&CK. Dashboard is strictly private and unreachable from the Internet (no exposed ports).'
        },
        command: 'docker ps --filter name=wazuh --format "{{.Names}}: {{.Status}}"'
      }
    ],
    workflowUrl:
      'https://github.com/MM123FS/devsecops-portfolio/actions/workflows/devsecops.yml'
  }
};
