import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function BtsSection({ lang }) {
  const { bts } = portfolioData;
  const [selectedId, setSelectedId] = useState(bts.nodes[0].id);
  const [copied, setCopied] = useState(false);

  const node = bts.nodes.find((n) => n.id === selectedId) || bts.nodes[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(node.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="bts" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">06 / Backend Infra & Security</div>
          <h2 className="section-title">{bts.title[lang]}</h2>
          <p className="section-subtitle">{bts.subtitle[lang]}</p>
        </div>

        <div className="bts-flow" role="tablist" aria-label="BTS architecture nodes">
          {bts.nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              role="tab"
              aria-selected={n.id === node.id}
              className={`bts-node ${n.id === node.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(n.id);
                setCopied(false);
              }}
            >
              <div className="bts-step tabular">STEP {n.step}</div>
              <div className="bts-node-title">{n.title}</div>
              <div className="bts-node-sub">{n.sub}</div>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={node.id}
            className="bts-detail"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <div>
              <div className="section-eyebrow">NODE {node.step}</div>
              <h3 className="project-title">{node.title}</h3>
              <p className="project-copy">{node.detail[lang]}</p>
              <a
                href={bts.workflowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="proj-link"
              >
                <span>GitHub Actions CI/CD</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div>
              <div className="section-eyebrow">Verification Command</div>
              <div className="cmd-box">
                <code>$ {node.command}</code>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopy}
                  aria-label="Copy command"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'OK' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
