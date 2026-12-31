import { Shield, Sun, Moon, Languages } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ lang, setLang, theme, setTheme }) {
  const labels = portfolioData.nav[lang];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Mohammed Mouhssine Home">
          <Shield size={17} className="heading-icon-accent" />
          <span>mohammed.mouhssine</span>
          <span className="brand-accent">~/secops</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#architecture">{labels.architecture}</a>
          <a href="#projects">{labels.projects}</a>
          <a href="#security">{labels.security}</a>
          <a href="#experience">{labels.experience}</a>
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            aria-label="Toggle language"
          >
            <Languages size={14} />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
}
