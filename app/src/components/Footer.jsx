import { portfolioData } from '../data/portfolioData';

export default function Footer({ lang }) {
  const { profile } = portfolioData;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name} —{' '}
          {lang === 'fr'
            ? 'Lab DevSecOps auto-hébergé sur Oracle Cloud A1 ARM64'
            : 'Self-hosted DevSecOps Lab on Oracle Cloud A1 ARM64'}
        </span>
        <span className="mono">{profile.email}</span>
      </div>
    </footer>
  );
}
