import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CertificationsSection({ lang }) {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">05 / Credentials</div>
          <h2 className="section-title">{certifications.title[lang]}</h2>
        </div>

        <div className="cert-grid">
          {certifications.certs.map((cert) => (
            <div key={cert.name} className="cert-card">
              <span className={`cert-status ${cert.done ? 'done' : 'progress'}`}>
                {cert.status[lang]}
              </span>
              <div style={{ fontWeight: 700, fontSize: '0.96rem', display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                <Award size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px' }} />
                <span>{cert.name}</span>
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{cert.issuer}</div>
            </div>
          ))}
        </div>

        <div className="lang-row">
          {certifications.languages.map((l) => (
            <div key={l.name.en} className="lang-pill">
              <span>{l.name[lang]}</span>
              <span className="lang-level">
                {typeof l.level === 'string' ? l.level : l.level[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
