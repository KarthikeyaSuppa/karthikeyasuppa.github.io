import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { ExternalLink } from 'lucide-react';
import { QUILLNIGHT_LAYERS } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';

export function QuillnightCut() {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const selected = QUILLNIGHT_LAYERS[selectedIdx];

  useEffect(() => {
    if (!detailRef.current || prefersReducedMotion()) return;
    animate(detailRef.current, {
      translateY: [6, 0],
      opacity: [0.6, 1],
      duration: 280,
      ease: 'outExpo',
    });
  }, [selectedIdx]);

  return (
    <section id="quillnight" className="paper-alt section-pad">
      <div className="container cut-grid">
        <div className="cut-copy">
          <h2 className="display-cut">
            Quillnight
            <br />
            (viewquill)
          </h2>
          <p className="heading-sub cut-accent-line">
            Local-first AI writing &amp; storyboarding studio tailored for dyslexic writers.
          </p>
          <p>
            Built as the second generation of VIBE. Combines a React Flow story canvas, 29-table SQLite/Alembic library, hybrid FTS5 + sqlite-vec retrieval, LiteLLM SSE diff-based editing where writers approve changes before applying, AES-256-GCM encrypted <code>.quillproj</code> bundles, and LAN/Firebase Notes sync.
          </p>
          <div className="tag-list">
            {['React 19', 'TypeScript', 'FastAPI', 'SQLite/Alembic', 'LiteLLM SSE', 'AES-256-GCM'].map((tg) => (
              <span key={tg} className="tag tag-director">
                {tg}
              </span>
            ))}
          </div>
          <div>
            <a
              href="https://github.com/KarthikeyaSuppa/viewquill"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>View GitHub Repo</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="arch-plate dark" aria-label="Quillnight architecture flow">
          <div className="arch-plate-header">
            <span className="mono-meta arch-plate-caption-dark">
              Interactive System Flow · Click any layer
            </span>
            <span className="mono-meta" style={{ color: 'var(--ink-text-secondary)' }}>
              29 tables · Offline-first
            </span>
          </div>

          <div className="arch-stack">
            {QUILLNIGHT_LAYERS.map((layer, idx) => (
              <button
                key={layer.id}
                type="button"
                aria-pressed={idx === selectedIdx}
                className={`arch-layer ${idx === selectedIdx ? 'selected' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <span className="arch-layer-title">{layer.title}</span>
                <span className="arch-layer-tech">{layer.tech}</span>
              </button>
            ))}
          </div>

          <div ref={detailRef} className="arch-detail-box" aria-live="polite">
            <strong style={{ color: 'var(--static-white)' }}>{selected.role}:</strong> {selected.detail}
          </div>
        </div>
      </div>
    </section>
  );
}
