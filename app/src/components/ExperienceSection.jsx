import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceSection({ lang }) {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 / Background</div>
          <h2 className="section-title">{experience.title[lang]}</h2>
        </div>

        <div className="two-col">
          <div>
            <h3 className="col-heading">
              <Briefcase size={18} style={{ color: 'var(--accent)' }} />
              {experience.workLabel[lang]}
            </h3>

            {experience.work.map((job) => (
              <div key={job.org} className="timeline-card">
                <div className="timeline-top">
                  <div className="timeline-role">{job.role[lang]}</div>
                  <span className="timeline-period">{job.period[lang]}</span>
                </div>
                <div className="timeline-org">{job.org}</div>
                <ul className="timeline-list">
                  {job.highlights[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="col-heading">
              <GraduationCap size={18} style={{ color: 'var(--accent)' }} />
              {experience.eduLabel[lang]}
            </h3>

            {experience.education.map((edu) => (
              <div key={edu.school} className="timeline-card">
                <div className="timeline-top">
                  <div className="timeline-role">{edu.degree[lang]}</div>
                  <span className="timeline-period">
                    {typeof edu.period === 'string' ? edu.period : edu.period[lang]}
                  </span>
                </div>
                <div className="timeline-org">{edu.school}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
