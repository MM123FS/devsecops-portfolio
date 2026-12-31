import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, ShieldCheck } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { portfolioData } from '../data/portfolioData';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };

export default function Hero({ lang }) {
  const { profile } = portfolioData;

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-badges">
          <span className="status-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{profile.availability[lang]}</span>
          </span>

          <span className="meta-badge">
            <ShieldCheck size={12} />
            <span>{profile.liveLab[lang]}</span>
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

            {/* Single unified personal description */}
            <p className="hero-bio">{profile.bio[lang]}</p>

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
      </div>
    </section>
  );
}
