import { motion } from 'framer-motion';
import { Shield, Sun, Moon, Languages } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ lang, setLang, theme, setTheme, activeSection }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#hero" className="brand" aria-label="Mohammed Mouhssine Home">
          <Shield size={17} className="accent-icon" />
          <span>mohammed.mouhssine</span>
          <span className="brand-accent">~/sec</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {portfolioData.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {item[lang]}
                {isActive && (
                  <motion.span
                    layoutId="nav-spy-bar"
                    className="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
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
