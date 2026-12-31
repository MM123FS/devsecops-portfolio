import { portfolioData } from '../data/portfolioData';

export default function Footer({ lang }) {
  const { profile } = portfolioData;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name} —{' '}
          {lang === 'fr'
            ? 'Lab DevSecOps auto-hébergé sur VPS Linux durci'
            : 'Self-hosted DevSecOps Lab on a hardened Linux VPS'}
        </span>
        <span className="mono">{profile.email}</span>
      </div>
    </footer>
  );
}
