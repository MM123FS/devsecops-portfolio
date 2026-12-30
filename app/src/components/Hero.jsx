import { MapPin, Mail, Github, Linkedin, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ lang }) {
  const { profile } = portfolioData;

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{profile.availability[lang]}</span>
        </div>

        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role[lang]}</p>
        <p className="hero-summary">{profile.heroSummary[lang]}</p>

        <div className="hero-meta">
          <span className="hero-meta-item">
            <MapPin size={16} />
            {profile.location} — {profile.mobility[lang]}
          </span>
          <a href={`mailto:${profile.email}`} className="hero-meta-item">
            <Mail size={16} />
            {profile.email}
          </a>
        </div>

        <div className="hero-actions">
          <a href="#architecture" className="btn-primary">
            <Terminal size={16} />
            {lang === 'fr' ? 'Inspecter l’infrastructure' : 'Inspect Infrastructure'}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} />
            {profile.githubHandle}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
