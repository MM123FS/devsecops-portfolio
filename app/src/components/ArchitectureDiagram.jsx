import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ArchitectureDiagram({ lang }) {
  const { architecture } = portfolioData;
  const [selectedId, setSelectedId] = useState(architecture.nodes[0].id);

  const selectedNode =
    architecture.nodes.find((n) => n.id === selectedId) || architecture.nodes[0];

  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">01 / Live Ops Blueprint</div>
          <h2 className="section-title">{architecture.title[lang]}</h2>
          <p className="section-subtitle">{architecture.subtitle[lang]}</p>
        </div>

        <div className="arch-flow" role="tablist" aria-label="Infrastructure nodes">
          {architecture.nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={node.id === selectedNode.id}
              className={`arch-node ${node.id === selectedNode.id ? 'active' : ''}`}
              onClick={() => setSelectedId(node.id)}
            >
              <div className="arch-step">NODE {node.step}</div>
              <div className="arch-node-title">{node.label[lang]}</div>
              <div className="arch-node-tech">{node.tech}</div>
            </button>
          ))}
        </div>

        <div className="arch-panel" role="tabpanel">
          <div>
            <span className="arch-panel-zone">{selectedNode.zone}</span>
            <h3>{selectedNode.label[lang]}</h3>
            <p>{selectedNode.summary[lang]}</p>

            <ul className="hardening-list">
              {selectedNode.hardening[lang].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="hardening-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="code-box">
            <div className="code-box-header">{selectedNode.snippetTitle}</div>
            <pre>
              <code>{selectedNode.snippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
