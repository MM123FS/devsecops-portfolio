import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, X, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };

export default function CvSection({ lang }) {
  const { profile, cvSection } = portfolioData;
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
          <div className="section-eyebrow">05 / Resume & Credentials</div>
          <h2 className="section-title">{cvSection.title[lang]}</h2>
          <p className="section-subtitle">{cvSection.subtitle[lang]}</p>
        </div>

        <div className="cv-card">
          <div>
            <div className="cv-cmd">$ cat Mohammed_Mouhssine_CV.pdf</div>
            <h3 className="project-title">
              {profile.name} — {profile.headline[lang]}
            </h3>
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
              className="drawer drawer-pdf"
              role="dialog"
              aria-modal="true"
              aria-label="Aperçu du CV PDF"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={SPRING}
            >
              <div className="drawer-head">
                <div>
                  <div className="section-eyebrow">
                    <FileText size={12} /> Mohammed_Mouhssine_CV.pdf
                  </div>
                  <h3 className="project-title">
                    {lang === 'fr' ? 'Aperçu du CV (PDF)' : 'Resume Preview (PDF)'}
                  </h3>
                </div>
                <div className="cv-actions">
                  <a
                    href={profile.cvPdfPath}
                    download="Mohammed_Mouhssine_CV.pdf"
                    className="social-btn social-btn-primary"
                  >
                    <Download size={14} />
                    <span>{cvSection.downloadBtn[lang]}</span>
                  </a>
                  <a
                    href={profile.cvPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="drawer-close"
                    aria-label={lang === 'fr' ? 'Ouvrir dans un onglet' : 'Open in new tab'}
                  >
                    <ExternalLink size={16} />
                  </a>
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

              <iframe
                src={`${profile.cvPdfPath}#view=FitH`}
                className="cv-pdf-frame"
                title={`CV ${profile.name}`}
              />

              <p className="cv-pdf-fallback">
                {lang === 'fr'
                  ? 'Si votre navigateur n’affiche pas le PDF intégré, utilisez le bouton « Télécharger PDF » ou ouvrez-le dans un nouvel onglet.'
                  : 'If your browser does not render embedded PDFs, use “Download PDF” or open it in a new tab.'}
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
