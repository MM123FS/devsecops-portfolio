// Clean inline SVG brand marks — zero external CDN requests (preserves strict CSP)
const STACK_ITEMS = [
  {
    name: 'Docker',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm6-3h2v2h-2V4zm-3 0h2v2h-2V4zM4 10h12v1c2.2 0 3.7-.7 4.5-1.8.4.7.5 1.7.2 2.7-.5 1.6-2 2.6-3.7 2.8-.6 3.5-3.4 5.3-7.6 5.3C4.8 20 2 17.3 2 13v-3h2zm0 2v1c0 3 1.9 5 5.4 5 3.3 0 5.5-1.5 5.8-4.5H14V12H4z" />
      </svg>
    )
  },
  {
    name: 'Kubernetes (k3s)',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.4 20.5,16.6 12,21.5 3.5,16.6 3.5,7.4" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2.5V9M20.5 7.4L14.6 10.5M20.5 16.6L14.6 13.5M12 21.5V15M3.5 16.6L9.4 13.5M3.5 7.4L9.4 10.5" />
      </svg>
    )
  },
  {
    name: 'Terraform',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M3 4l6 3.5v7L3 11V4zm7 4l6 3.5v7L10 15V8zm7-4l4 2.3v7l-4-2.3V4zm-7 12l6 3.5v3L10 19v-3z" />
      </svg>
    )
  },
  {
    name: 'Oracle Cloud (OCI)',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <rect x="2.5" y="7" width="19" height="10" rx="5" />
      </svg>
    )
  },
  {
    name: 'Wazuh SIEM',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 2.5L4 6v5.5c0 5 3.4 9.1 8 10.2 4.6-1.1 8-5.2 8-10.2V6l-8-3.5z" />
        <path d="M7.5 10l1.8 5L12 10.5 14.7 15l1.8-5" />
      </svg>
    )
  },
  {
    name: 'Ubuntu Linux',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <circle cx="12" cy="12" r="5.5" />
        <circle cx="12" cy="3.5" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="4.8" cy="16.2" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="19.2" cy="16.2" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    name: 'Nginx',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.4 20.5,16.6 12,21.5 3.5,16.6 3.5,7.4" />
        <path d="M9 15.5V8.5l6 7V8.5" />
      </svg>
    )
  },
  {
    name: 'GitHub Actions',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="12" r="2.5" />
        <circle cx="6.5" cy="17.5" r="2.5" />
        <path d="M9 6.5h2.5a3 3 0 013 3V12M9 17.5h2.5a3 3 0 003-3V12" />
      </svg>
    )
  },
  {
    name: 'Trivy',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 3l8 4v6c0 4.2-3 7.5-8 8.5C7 20.5 4 17.2 4 13V7l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    )
  }
];

export default function StackLogos() {
  return (
    <div className="stack-strip" aria-label="Core infrastructure and security stack">
      {STACK_ITEMS.map((item) => (
        <div key={item.name} className="stack-chip">
          <span className="stack-icon">{item.icon}</span>
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}
