import { ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function SecurityPosture({ lang }) {
  const { securityPosture } = portfolioData;

  return (
    <section id="security" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">03 / Shift-Left & Runtime Hardening</div>
          <h2 className="section-title">{securityPosture.title[lang]}</h2>
          <p className="section-subtitle">{securityPosture.subtitle[lang]}</p>
        </div>

        <div className="pipeline-grid">
          {securityPosture.pipelineStages.map((stage) => (
            <div key={stage.name} className="pipeline-card">
              <div className="pipeline-head">
                <span className="pipeline-name">{stage.name}</span>
                <span className="pipeline-type">{stage.type}</span>
              </div>
              <p className="pipeline-desc">{stage.desc[lang]}</p>
              <a
                href={securityPosture.workflowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="badge-active"
              >
                <CheckCircle2 size={12} />
                <span>{stage.status}</span>
                <ExternalLink size={11} />
              </a>
            </div>
          ))}
        </div>

        <p className="section-subtitle security-note">
          {securityPosture.badgesNote[lang]}
        </p>

        <h3 className="col-heading">
          <ShieldCheck size={18} className="heading-icon-success" />
          {lang === 'fr'
            ? 'En-têtes de sécurité HTTP appliqués (Nginx / Ingress)'
            : 'Enforced HTTP Security Headers (Nginx / Ingress)'}
        </h3>

        <div className="headers-table-wrap">
          {securityPosture.headers.map((h) => (
            <div key={h.name} className="headers-row">
              <span className="header-key">{h.name}</span>
              <code className="header-val">{h.value}</code>
              <span className="header-purpose">{h.purpose[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
