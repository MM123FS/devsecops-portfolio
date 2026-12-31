import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutGrid, List, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SPRING = { type: 'spring', stiffness: 300, damping: 30 };

export default function ProjectsShowcase({ lang, role }) {
  const { projects } = portfolioData;
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [view, setView] = useState('grid');
  const [activeProject, setActiveProject] = useState(null);

  const allTags = useMemo(() => {
    const set = new Set();
    projects.items.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects.items]);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...projects.items]
      .sort((a, b) => (a.roleOrder[role] ?? 99) - (b.roleOrder[role] ?? 99))
      .filter((p) => {
        const matchesTags =
          selectedTags.length === 0 || selectedTags.every((t) => p.tags.includes(t));
        const haystack = [
          p.title[lang],
          p.hook[lang],
          p.tags.join(' '),
          p.visual.code
        ]
          .join(' ')
          .toLowerCase();
        const matchesQuery = !query || haystack.includes(query);
        return matchesTags && matchesQuery;
      });
  }, [projects.items, role, selectedTags, search, lang]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">02 / Selected Work & Case Studies</div>
          <h2 className="section-title">{projects.title[lang]}</h2>
          <p className="section-subtitle">{projects.subtitle[lang]}</p>
        </div>

        {/* Search & View Toggle */}
        <div className="projects-toolbar">
          <div className="search-wrap">
            <Search size={15} className="search-icon" />
            <input
              type="search"
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={projects.searchPlaceholder[lang]}
              aria-label={projects.searchPlaceholder[lang]}
            />
          </div>

          <div className="view-toggle" role="group" aria-label="Layout toggle">
            <button
              type="button"
              className={`view-btn ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
            >
              <LayoutGrid size={14} />
              <span>{projects.viewGrid[lang]}</span>
            </button>
            <button
              type="button"
              className={`view-btn ${view === 'table' ? 'active' : ''}`}
              onClick={() => setView('table')}
            >
              <List size={14} />
              <span>{projects.viewTable[lang]}</span>
            </button>
          </div>
        </div>

        {/* Multi-select tag filter pills */}
        <div className="filter-pills" role="group" aria-label="Technology filters">
          <button
            type="button"
            className={`filter-pill ${selectedTags.length === 0 ? 'active' : ''}`}
            onClick={() => setSelectedTags([])}
          >
            {projects.allTagsLabel[lang]}
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-pill ${selectedTags.includes(tag) ? 'active' : ''}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            {lang === 'fr'
              ? 'Aucun projet ne correspond à ces filtres.'
              : 'No projects match the current filters.'}
          </div>
        ) : view === 'grid' ? (
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  className="project-card"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={{ y: -3 }}
                  transition={SPRING}
                  onClick={() => setActiveProject(project)}
                >
                  {/* Layer 1: Visual Preview */}
                  <div className="card-visual">
                    <div className="card-visual-top tabular">
                      <span>{project.year}</span>
                      <ArrowUpRight size={14} />
                    </div>
                    <div>
                      <div className="card-visual-code">{project.visual.code}</div>
                      <div className="card-visual-sub">{project.visual.sub}</div>
                    </div>
                  </div>

                  {/* Layer 2: Title + Single-Line Hook */}
                  <div className="card-body">
                    <h3 className="card-title">{project.title[lang]}</h3>
                    <p className="card-hook">{project.hook[lang]}</p>

                    {/* Layer 3: Max 3 Metadata Pills */}
                    <div className="card-pills">
                      {project.cardTags.slice(0, 3).map((tag) => (
                        <span key={tag} className="meta-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="index-table-wrap">
            <table className="index-table">
              <thead>
                <tr>
                  <th>{lang === 'fr' ? 'Année' : 'Year'}</th>
                  <th>{lang === 'fr' ? 'Projet' : 'Project'}</th>
                  <th>Stack</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id} onClick={() => setActiveProject(project)}>
                    <td className="tabular">{project.year}</td>
                    <td>
                      <strong>{project.title[lang]}</strong>
                      <div className="card-hook">{project.hook[lang]}</div>
                    </td>
                    <td>
                      <div className="card-pills card-pills-compact">
                        {project.cardTags.slice(0, 3).map((tag) => (
                          <span key={tag} className="meta-pill">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="index-action">
                      {projects.openCaseStudy[lang]} →
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Spring-Animated Case-Study Drawer */}
      <AnimatePresence>
        {activeProject && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
            />
            <motion.aside
              className="drawer-panel"
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title[lang]}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={SPRING}
            >
              <div className="drawer-header">
                <div>
                  <div className="drawer-eyebrow tabular">
                    {activeProject.year} · {activeProject.visual.code}
                  </div>
                  <h3 className="drawer-title">{activeProject.title[lang]}</h3>
                </div>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="par-block">
                <div className="par-label">
                  {lang === 'fr' ? '01 · Problème' : '01 · Problem'}
                </div>
                <p className="par-text">{activeProject.caseStudy[lang].problem}</p>
              </div>

              <div className="par-block">
                <div className="par-label">
                  {lang === 'fr' ? '02 · Action' : '02 · Action'}
                </div>
                <p className="par-text">{activeProject.caseStudy[lang].action}</p>
              </div>

              <div className="par-block">
                <div className="par-label">
                  {lang === 'fr' ? '03 · Résultat' : '03 · Result'}
                </div>
                <p className="par-text">{activeProject.caseStudy[lang].result}</p>
              </div>

              <div className="card-pills">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="meta-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
