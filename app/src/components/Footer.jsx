import { portfolioData } from '../data/portfolioData';

export default function Footer({ lang }) {
  const { profile } = portfolioData;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name} —{' '}
          {lang === 'fr'
            ? 'Lab DevSecOps auto-hébergé (Nginx durci · k3s · CI/CD · Wazuh SIEM)'
            : 'Self-hosted DevSecOps Lab (Hardened Nginx · k3s · CI/CD · Wazuh SIEM)'}
        </span>
        <span>{profile.email}</span>
      </div>
    </footer>
  );
}
