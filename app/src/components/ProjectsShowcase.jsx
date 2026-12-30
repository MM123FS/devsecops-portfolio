import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const TAB_KEYS = ['context', 'architecture', 'security', 'takeaways'];

function ProjectCard({ project, lang, tabLabels }) {
  const [activeTab, setActiveTab] = useState('context');

  return (
    <article className="project-card">
      <div className="project-top">
        <div>
          <h3 className="project-title">{project.title[lang]}</h3>
          <div className="project-badge">{project.badge}</div>
        </div>
        <span className="project-year">{project.year}</span>
      </div>

      <div className="tab-bar" role="tablist" aria-label={project.title[lang]}>
        {TAB_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            className={`tab-btn ${activeTab === key ? 'active' : ''}`}
            onClick={() => setActiveTab(key)}
          >
            {tabLabels[key]}
          </button>
        ))}
      </div>

      <div className="project-tab-body" role="tabpanel">
        {project.content[lang][activeTab]}
      </div>

      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ProjectsShowcase({ lang }) {
  const { projects } = portfolioData;
  const tabLabels = projects.tabs[lang];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">02 / Engineering & Security Labs</div>
          <h2 className="section-title">{projects.title[lang]}</h2>
          <p className="section-subtitle">{projects.subtitle[lang]}</p>
        </div>

        <div className="projects-grid">
          {projects.items.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              tabLabels={tabLabels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
