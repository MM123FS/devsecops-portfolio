import { Award, GraduationCap, Briefcase, Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceSection({ lang }) {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 / Formation & Parcours</div>
          <h2 className="section-title">{experience.title[lang]}</h2>
          <p className="section-subtitle">{experience.subtitle[lang]}</p>
        </div>

        <div className="parcours-layout">
          <div className="timeline">
            {experience.timeline.map((item) => (
              <article key={`${item.org}-${item.period}`} className="timeline-item">
                <span
                  className={`timeline-dot ${item.type === 'edu' ? 'edu' : ''}`}
                  aria-hidden="true"
                />
                <div className="timeline-meta">
                  <span className="timeline-period tabular">
                    {lang === 'fr' ? item.period : item.periodEn}
                  </span>
                  <span className="timeline-kind">
                    {item.type === 'edu' ? (
                      <>
                        <GraduationCap size={11} /> {lang === 'fr' ? 'Formation' : 'Education'}
                      </>
                    ) : (
                      <>
                        <Briefcase size={11} /> {lang === 'fr' ? 'Expérience' : 'Experience'}
                      </>
                    )}
                  </span>
                </div>
                <h3 className="timeline-title">{item.title[lang]}</h3>
                <div className="timeline-org">{item.org}</div>
                <p className="timeline-details">{item.details[lang]}</p>
                <div className="card-pills">
                  {item.badges.map((b) => (
                    <span key={b} className="meta-pill">
                      {b}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="side-stack">
            <h3 className="col-heading">
              <Award size={17} className="heading-icon-accent" />
              Certifications
            </h3>
            {experience.certs.map((cert) => (
              <div key={cert.name} className="cert-card">
                <span className={`cert-status ${cert.done ? 'done' : 'progress'}`}>
                  {cert.status[lang]}
                </span>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            ))}

            <h3 className="col-heading">
              <Globe size={17} className="heading-icon-accent" />
              {lang === 'fr' ? 'Langues' : 'Languages'}
            </h3>
            <div className="lang-row">
              {experience.languages.map((l) => (
                <div key={l.name.en} className="lang-pill">
                  <span>{l.name[lang]}</span>
                  <span className="lang-level">
                    {typeof l.level === 'string' ? l.level : l.level[lang]}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
