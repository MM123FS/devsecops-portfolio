import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, X, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };

export default function CvSection({ lang }) {
  const { profile, cvSection, formations } = portfolioData;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="cv" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 / Resume & Credentials</div>
          <h2 className="section-title">{cvSection.title[lang]}</h2>
          <p className="section-subtitle">{cvSection.subtitle[lang]}</p>
        </div>

        <div className="cv-card">
          <div>
            <div className="cv-cmd">$ cat Mohammed_Mouhssine_CV.pdf --format=summary</div>
            <h3 className="project-title">{profile.name} — {profile.headline[lang]}</h3>
            <div className="cv-meta tabular">
              {profile.availability[lang]} · {profile.rhythm[lang]}
            </div>
            <div className="cv-meta tabular">
              {profile.location} · {profile.phone} · {profile.email}
            </div>
          </div>

          <div className="cv-actions">
            <button
              type="button"
              className="social-btn social-btn-primary"
              onClick={() => setOpen(true)}
            >
              <Eye size={15} />
              <span>{cvSection.previewBtn[lang]}</span>
            </button>

            <a
              href={profile.cvPdfPath}
              download="Mohammed_Mouhssine_CV.pdf"
              className="social-btn"
            >
              <Download size={15} />
              <span>{cvSection.downloadBtn[lang]}</span>
            </a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="CV Preview"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={SPRING}
            >
              <div className="drawer-head">
                <div>
                  <div className="section-eyebrow">
                    <FileText size={12} /> Interactive Resume
                  </div>
                  <h3 className="project-title">{profile.name}</h3>
                  <div className="cv-meta">{profile.email} · {profile.phone}</div>
                </div>
                <div className="cv-actions">
                  <button
                    type="button"
                    className="drawer-close"
                    onClick={() => window.print()}
                    aria-label="Print resume"
                  >
                    <Printer size={16} />
                  </button>
                  <button
                    type="button"
                    className="drawer-close"
                    onClick={() => setOpen(false)}
                    aria-label="Close resume preview"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="drawer-box">
                <div className="section-eyebrow">
                  {lang === 'fr' ? 'Profil' : 'Profile'}
                </div>
                <p className="project-copy">{profile.bio[lang]}</p>
              </div>

              <div className="drawer-box">
                <div className="section-eyebrow">
                  {lang === 'fr' ? 'Formation & Stages' : 'Education & Experience'}
                </div>
                {formations.items.map((it) => (
                  <div key={it.id} className="cv-skill-row">
                    <strong>{it.title[lang]}</strong>
                    <span className="cert-sub tabular">
                      {it.org} · {lang === 'fr' ? it.period : it.periodEn}
                    </span>
                  </div>
                ))}
              </div>

              <div className="drawer-box">
                <div className="section-eyebrow">
                  {lang === 'fr' ? 'Compétences techniques' : 'Technical Skills'}
                </div>
                {cvSection.skillsGroups.map((g) => (
                  <div key={g.label.en} className="cv-skill-row">
                    <strong>{g.label[lang]}</strong>
                    <div className="mini-logos">
                      {g.items.map((skill) => (
                        <span key={skill} className="mini-logo-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={profile.cvPdfPath}
                download="Mohammed_Mouhssine_CV.pdf"
                className="social-btn social-btn-primary"
              >
                <Download size={15} />
                <span>{cvSection.downloadBtn[lang]}</span>
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
