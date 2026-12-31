import { portfolioData } from '../data/portfolioData';
import BrandLogo from './BrandLogo';

export default function TechStackSection({ lang, selectedTech, onSelectTech }) {
  const { techStack, projects } = portfolioData;

  const getCount = (techId) =>
    projects.items.filter((p) => p.tech.includes(techId)).length;

  const handleClick = (techId) => {
    const next = selectedTech === techId ? '' : techId;
    onSelectTech(next);
    if (next) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">02 / Tech Stack</div>
          <h2 className="section-title">{techStack.title[lang]}</h2>
          <p className="section-subtitle">{techStack.subtitle[lang]}</p>
        </div>

        <div className="stack-grid">
          {techStack.core.map((item) => {
            const count = getCount(item.id);
            const isActive = selectedTech === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`stack-tile ${item.featured ? 'featured' : ''} ${
                  isActive ? 'active' : ''
                }`}
                onClick={() => handleClick(item.id)}
                aria-pressed={isActive}
              >
                <div className="stack-tile-head">
                  <span className="stack-logo-box">
                    <BrandLogo name={item.id} size={20} />
                  </span>
                  <span className="stack-count tabular">
                    {count} {lang === 'fr' ? 'proj.' : 'proj'}
                  </span>
                </div>
                <div className="stack-name">{item.id}</div>
                <div className="stack-cat">{item.category}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
