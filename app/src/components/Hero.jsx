import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Server } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { portfolioData, ROLE_IDS } from '../data/portfolioData';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };

export default function Hero({ lang, role, setRole }) {
  const { profile, roles } = portfolioData;
  const activeRole = roles[role];

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-badges">
          <span className="status-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{profile.availability[lang]}</span>
          </span>

          <span className="meta-badge tabular">
            <Server size={12} />
            <span>{profile.liveLab.ip}</span>
            <span>· {profile.liveLab.host}</span>
          </span>

          <span className="meta-badge">
            <MapPin size={12} />
            <span>{profile.location}</span>
          </span>
        </div>

        <div className="hero-grid">
          <div>
            <h1 className="hero-focal">{profile.headline[lang]}</h1>
            <p className="hero-name-line">
              {profile.name} · ISEN Méditerranée (Bac+4)
            </p>

            {/* Dynamic Role/Lens Switcher */}
            <div className="role-switcher" role="tablist" aria-label="Role lens">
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
                        layoutId="hero-role-pill"
                        className="role-pill"
                        transition={SPRING}
                      />
                    )}
                    <span>{roles[id].label[lang]}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${role}-${lang}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <p className="hero-sub">{activeRole.subHeadline[lang]}</p>
                <p className="hero-bio">{profile.bio[lang]}</p>
              </motion.div>
            </AnimatePresence>

            {/* Prominent Social Links (Accessible) */}
            <div className="social-bar" aria-label="Social links">
              <a
                href={`mailto:${profile.email}`}
                className="social-btn social-btn-primary"
                aria-label="Send email to Mohammed Mouhssine"
              >
                <Mail size={15} />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub profile"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <motion.div
            className="hero-photo-card"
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

        <AnimatePresence mode="wait">
          <motion.div
            key={`kpi-${role}`}
            className="kpi-grid"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {activeRole.highlights.map((m) => (
              <div key={m.label.en} className="kpi-card">
                <div className="kpi-value tabular">{m.value}</div>
                <div className="kpi-label">{m.label[lang]}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
