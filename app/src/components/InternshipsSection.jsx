import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function InternshipsSection({ lang }) {
  const { formations } = portfolioData;
  const expItems = formations.items.filter((it) => it.kind === 'exp');
  const [openId, setOpenId] = useState(expItems[0]?.id || '');

  return (
    <section id="internships" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            {lang === 'fr' ? '04 / Stages & Expériences' : '04 / Internships'}
          </div>
          <h2 className="section-title">
            {lang === 'fr' ? 'Stages & Expériences' : 'Internships & Experience'}
          </h2>
          <p className="section-subtitle">
            {lang === 'fr'
              ? 'Expériences professionnelles en sécurité applicative, support IT et réseaux d’entreprise.'
              : 'Hands-on internships in application security, IT support, and enterprise networking.'}
          </p>
        </div>

        <div className="timeline">
          {expItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className="timeline-card">
                <span className="timeline-dot" aria-hidden="true" />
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
      </div>
    </section>
  );
}
