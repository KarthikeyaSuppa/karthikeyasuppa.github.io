import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { MILKYSHELL_LAYERS } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';

export function MilkyShellCut() {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const selected = MILKYSHELL_LAYERS[selectedIdx];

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
    <section id="milkyshell" className="paper-surface section-pad">
      <div className="container cut-grid reverse">
        <div className="arch-plate light" aria-label="MilkyShell sanitized architecture">
          <div className="arch-plate-header">
            <span className="mono-meta arch-plate-caption-light">
              Sanitized Architecture Preview · No Personal Capture
            </span>
            <span className="mono-meta" style={{ color: 'var(--paper-text-secondary)' }}>
              Tauri v2 · Rust
            </span>
          </div>

          <div className="arch-stack">
            {MILKYSHELL_LAYERS.map((layer, idx) => (
              <button
                key={layer.id}
                type="button"
                aria-pressed={idx === selectedIdx}
                className={`arch-layer light-layer ${idx === selectedIdx ? 'selected' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <span className="arch-layer-title">{layer.title}</span>
                <span className="arch-layer-tech">{layer.tech}</span>
              </button>
            ))}
          </div>

          <div ref={detailRef} className="arch-detail-box light" aria-live="polite">
            <strong style={{ color: 'var(--paper-text-primary)' }}>{selected.role}:</strong> {selected.detail}
          </div>
        </div>

        <div className="cut-copy">
          <h2 className="display-cut">MilkyShell (v3.1.1)</h2>
          <p className="heading-sub cut-accent-line">
            Windows 11 translucent desktop shell &amp; hybrid local-first AI assistant.
          </p>
          <p>
            Pairs a Rust/Tauri v2 overlay with SQLite WAL/FTS5 persistence, 3-tier execution guardrails before running OS commands, WASAPI voice wake, and Ollama/Groq orchestration. Kept private; personal desktop screenshots are intentionally excluded until a clean stripped capture is ready.
          </p>
          <div className="tag-list">
            {['Tauri v2', 'Rust / Win32', 'React 19', 'TypeScript', 'SQLite WAL/FTS5', 'Ollama / Groq'].map((tg) => (
              <span key={tg} className="tag tag-paper">
                {tg}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
