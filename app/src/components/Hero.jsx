import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Server } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { portfolioData, ROLE_IDS } from '../data/portfolioData';
import StackLogos from './StackLogos';

const SPRING = { type: 'spring', stiffness: 300, damping: 30 };

export default function Hero({ lang, role, setRole }) {
  const { profile, roles } = portfolioData;
  const activeRole = roles[role];

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-top-badges">
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability[lang]}</span>
          </span>

          <span className="lab-pill tabular">
            <Server size={13} />
            <strong>{profile.liveLab.ip}</strong>
            <span>/ {profile.liveLab.host}</span>
          </span>

          <span className="lab-pill">
            <MapPin size={13} />
            <span>
              {profile.location} · {profile.mobility[lang]}
            </span>
          </span>
        </div>

        {/* 3-Lens Role Switcher with shared Framer Motion layoutId pill */}
        <div className="role-switcher" role="tablist" aria-label="Role perspective">
          {ROLE_IDS.map((id) => {
            const isActive = id === role;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`role-btn ${isActive ? 'active' : ''}`}
                onClick={() => setRole(id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-role-pill"
                    className="role-btn-pill"
                    transition={SPRING}
                  />
                )}
                <span>{roles[id].label[lang]}</span>
              </button>
            );
          })}
        </div>

        <div className="hero-grid">
          <div>
            <h1 className="hero-name">{profile.name}</h1>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${role}-${lang}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <p className="hero-tagline">{activeRole.tagline[lang]}</p>
                <p className="hero-summary">{activeRole.summary[lang]}</p>
              </motion.div>
            </AnimatePresence>

            {/* Direct Contact Bar (Above the Fold) */}
            <div className="contact-bar">
              <a
                href={`mailto:${profile.email}`}
                className="contact-chip contact-chip-primary"
              >
                <Mail size={15} />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip"
              >
                <Github size={15} />
                <span>GitHub · MM123FS</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <motion.div
            className="hero-photo-frame"
            whileHover={{ scale: 1.02 }}
            transition={SPRING}
          >
            <img
              src={profilePhoto}
              alt="Portrait of Mohammed Mouhssine"
              className="hero-photo"
            />
          </motion.div>
        </div>

        {/* Role-Swapped KPIs with Tabular Numerals */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`kpi-${role}`}
            className="kpi-grid"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeRole.metrics.map((metric) => (
              <div key={metric.label.en} className="kpi-card">
                <div className="kpi-value tabular">{metric.value}</div>
                <div className="kpi-label">{metric.label[lang]}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Core Stack Logos Strip */}
        <StackLogos />
      </div>
    </section>
  );
}
