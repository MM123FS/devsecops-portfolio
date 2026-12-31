import { BRAND_ICONS } from '../data/brandIcons';

export default function BrandLogo({ name, size = 20 }) {
  const entry = BRAND_ICONS[name];
  if (!entry) return null;

  if (entry.custom === 'wazuh') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path
          d="M12 2L4 5.6v5.7c0 5.1 3.4 9.3 8 10.7 4.6-1.4 8-5.6 8-10.7V5.6L12 2z"
          fill="#00A9E0"
          fillOpacity="0.2"
          stroke="#00A9E0"
          strokeWidth="1.8"
        />
        <path
          d="M7.2 9.4l1.9 5.4 2.9-4.7 2.9 4.7 1.9-5.4"
          stroke="#00A9E0"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (entry.custom === 'oracle') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <rect
          x="2"
          y="7"
          width="20"
          height="10"
          rx="5"
          stroke="#F80000"
          strokeWidth="2.4"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={entry.color}
      aria-hidden="true"
    >
      <path d={entry.path} />
    </svg>
  );
}
