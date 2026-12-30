import { portfolioData } from '../data/portfolioData';

export default function Footer({ lang }) {
  const { profile } = portfolioData;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name} —{' '}
          {lang === 'fr'
            ? 'Lab DevSecOps auto-hébergé (Phase 1 : Frontend statique)'
            : 'Self-hosted DevSecOps Lab (Phase 1: Static Frontend)'}
        </span>
        <span>{profile.email}</span>
      </div>
    </footer>
  );
}
