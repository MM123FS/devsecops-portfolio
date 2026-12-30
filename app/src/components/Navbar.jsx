import { Shield, Sun, Moon, Languages } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ lang, setLang, theme, setTheme }) {
  const labels = portfolioData.nav[lang];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Mohammed Mouhssine Home">
          <Shield size={18} className="brand-mono" />
          <span>mohammed.mouhssine</span>
          <span className="brand-mono">~/secops</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#architecture">{labels.architecture}</a>
          <a href="#projects">{labels.projects}</a>
          <a href="#security">{labels.security}</a>
          <a href="#experience">{labels.experience}</a>
          <a href="#certifications">{labels.certifications}</a>
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            aria-label="Toggle language"
          >
            <Languages size={15} />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>
    </header>
  );
}
