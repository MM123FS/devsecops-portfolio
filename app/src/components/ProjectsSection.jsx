import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, List, X, Github, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import BrandLogo from './BrandLogo';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };

export default function ProjectsSection({
  lang,
  role,
  selectedTech,
  onClearTech
}) {
  const { projects } = portfolioData;
  const [view, setView] = useState('grid');
  const [active, setActive] = useState(null);

  const list = useMemo(() => {
    return [...projects.items]
      .sort((a, b) => (a.roleOrder[role] ?? 99) - (b.roleOrder[role] ?? 99))
      .filter((p) => (!selectedTech ? true : p.tech.includes(selectedTech)));
  }, [projects.items, role, selectedTech]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">05 / Projects</div>
          <h2 className="section-title">{projects.title[lang]}</h2>
          <p className="section-subtitle">{projects.subtitle[lang]}</p>
        </div>

        <div className="projects-bar">
          <div className="active-filters">
            <span className="meta-badge tabular">
              {list.length} / {projects.items.length}{' '}
              {lang === 'fr' ? 'projets' : 'projects'}
            </span>
            {selectedTech && (
              <button
                type="button"
                className="filter-tag"
                onClick={onClearTech}
              >
                <BrandLogo name={selectedTech} size={13} />
                <span>{selectedTech}</span>
                <X size={12} />
              </button>
            )}
          </div>

          <div className="view-toggle" role="group" aria-label="Project layout">
            <button
              type="button"
              className={`view-btn ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
            >
              <LayoutGrid size={14} />
              <span>{lang === 'fr' ? 'Grille' : 'Grid'}</span>
            </button>
            <button
              type="button"
              className={`view-btn ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
            >
              <List size={14} />
              <span>{lang === 'fr' ? 'Liste' : 'List'}</span>
            </button>
          </div>
        </div>

        {view === 'grid' ? (
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.article
                  layout
                  key={p.id}
                  className="project-card"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={{ y: -2 }}
                  transition={SPRING}
                  onClick={() => setActive(p)}
                >
                  <div className="project-top tabular">
                    <span>{p.year}</span>
                    <span>{p.duration}</span>
                  </div>

                  <pre className="project-term">
                    <code>{p.terminal}</code>
                  </pre>

                  <h3 className="project-title">{p.title[lang]}</h3>
                  <p className="project-copy">
                    <strong>{lang === 'fr' ? 'Problème :' : 'Problem:'}</strong>{' '}
                    {p.problem[lang]}
                  </p>
                  <p className="project-copy">
                    <strong>{lang === 'fr' ? 'Résultat :' : 'Outcome:'}</strong>{' '}
                    {p.outcome[lang]}
                  </p>

                  <div className="project-footer">
                    <div className="mini-logos">
                      {p.tech.slice(0, 4).map((t) => (
                        <span key={t} className="mini-logo-pill">
                          <BrandLogo name={t} size={12} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>

                    <div className="proj-links" onClick={(e) => e.stopPropagation()}>
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-link"
                          aria-label={`${p.title[lang]} GitHub`}
                        >
                          <Github size={14} />
                        </a>
                      )}
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-link"
                          aria-label={`${p.title[lang]} Live`}
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="index-wrap">
            <table className="index-table">
              <thead>
                <tr>
                  <th>{lang === 'fr' ? 'Année' : 'Year'}</th>
                  <th>{lang === 'fr' ? 'Projet' : 'Project'}</th>
                  <th>Stack</th>
                  <th>{lang === 'fr' ? 'Durée' : 'Time'}</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.id} onClick={() => setActive(p)}>
                    <td className="tabular">{p.year}</td>
                    <td>
                      <strong>{p.title[lang]}</strong>
                      <div className="cert-sub">{p.outcome[lang]}</div>
                    </td>
                    <td>
                      <div className="mini-logos">
                        {p.tech.slice(0, 3).map((t) => (
                          <span key={t} className="mini-logo-pill">
                            <BrandLogo name={t} size={12} />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="mono tabular">{p.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <>
            <motion.div
              className="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
            />
            <motion.aside
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={active.title[lang]}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={SPRING}
            >
              <div className="drawer-head">
                <div>
                  <div className="section-eyebrow tabular">
                    {active.year} · {active.duration}
                  </div>
                  <h3 className="project-title">{active.title[lang]}</h3>
                </div>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={() => setActive(null)}
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <pre className="project-term">
                <code>{active.terminal}</code>
              </pre>

              <div className="drawer-box">
                <div className="section-eyebrow">
                  {lang === 'fr' ? 'Problème' : 'Problem'}
                </div>
                <p className="project-copy">{active.problem[lang]}</p>
              </div>

              <div className="drawer-box">
                <div className="section-eyebrow">
                  {lang === 'fr' ? 'Architecture & Actions' : 'Architecture & Actions'}
                </div>
                <p className="project-copy">{active.details[lang]}</p>
              </div>

              <div className="drawer-box">
                <div className="section-eyebrow">
                  {lang === 'fr' ? 'Résultat' : 'Outcome'}
                </div>
                <p className="project-copy">{active.outcome[lang]}</p>
              </div>

              <div className="mini-logos">
                {active.tech.map((t) => (
                  <span key={t} className="mini-logo-pill">
                    <BrandLogo name={t} size={13} />
                    <span>{t}</span>
                  </span>
                ))}
              </div>

              <div className="cv-actions">
                {active.github && (
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn social-btn-primary"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                )}
                {active.live && (
                  <a
                    href={active.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                  >
                    <ExternalLink size={15} />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
