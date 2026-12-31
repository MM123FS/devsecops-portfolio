import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Award, Globe, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import BrandLogo from './BrandLogo';

export default function FormationsSection({ lang }) {
  const { formations } = portfolioData;
  const [openId, setOpenId] = useState(formations.items[0].id);

  return (
    <section id="formations" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">03 / Formations</div>
          <h2 className="section-title">{formations.title[lang]}</h2>
          <p className="section-subtitle">{formations.subtitle[lang]}</p>
        </div>

        <div className="formations-layout">
          <div className="timeline">
            {formations.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article key={item.id} className="timeline-card">
                  <span
                    className={`timeline-dot ${item.kind === 'edu' ? 'edu' : ''}`}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    className="timeline-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                  >
                    <div className="timeline-top">
                      <span className="timeline-period tabular">
                        {lang === 'fr' ? item.period : item.periodEn}
                      </span>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                    <h3 className="timeline-title">{item.title[lang]}</h3>
                    <div className="timeline-org">{item.org}</div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        className="timeline-modules"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.modules[lang].map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>

          <aside className="side-group">
            <h3 className="side-heading">
              <Award size={16} className="accent-icon" />
              Certifications
            </h3>
            {formations.certs.map((cert) => (
              <div key={cert.name} className="cert-card">
                <span className="stack-logo-box">
                  <BrandLogo name={cert.brand} size={18} />
                </span>
                <div>
                  <span className={`cert-status ${cert.done ? 'done' : 'progress'}`}>
                    {cert.status[lang]}
                  </span>
                  <div className="cert-title">{cert.name}</div>
                  <div className="cert-sub">{cert.issuer}</div>
                </div>
              </div>
            ))}

            <h3 className="side-heading">
              <Globe size={16} className="accent-icon" />
              {lang === 'fr' ? 'Langues' : 'Languages'}
            </h3>
            <div className="lang-row">
              {formations.languages.map((l) => (
                <div key={l.name.en} className="lang-pill">
                  <span>{l.name[lang]}</span>
                  <span className="lang-lvl">
                    {typeof l.level === 'string' ? l.level : l.level[lang]}
                  </span>
                </div>
              ))}
            </div>

            <h3 className="side-heading">
              <Users size={16} className="accent-icon" />
              {lang === 'fr' ? 'Vie associative' : 'Volunteering'}
            </h3>
            {formations.volunteering.map((v) => (
              <div key={v.org} className="cert-card">
                <div>
                  <div className="cert-title">{v.org}</div>
                  <div className="cert-sub tabular">
                    {v.period} · {v.role[lang]}
                  </div>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
