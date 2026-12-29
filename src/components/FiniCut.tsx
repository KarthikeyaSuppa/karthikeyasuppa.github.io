import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { FINI_SCENES } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';

export function FiniCut() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const phoneRef = useRef<HTMLImageElement | null>(null);
  const scene = FINI_SCENES[sceneIdx];

  useEffect(() => {
    if (!phoneRef.current || prefersReducedMotion()) return;
    animate(phoneRef.current, {
      scale: [1.03, 1],
      opacity: [0.45, 1],
      duration: 380,
      ease: 'outExpo',
    });
  }, [sceneIdx]);

  const step = (dir: -1 | 1) => {
    setSceneIdx((prev) => (prev + dir + FINI_SCENES.length) % FINI_SCENES.length);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <section
      id="fini"
      className="forest-surface section-pad"
      onKeyDown={onKeyDown}
    >
      <div className="container fini-layout">
        <div className="fini-copy">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span className="mono-meta" style={{ color: 'var(--fini-accent)' }}>
              Product Concept &amp; AI-Assisted Prototype · Blurred Captures
            </span>
            <h2 className="display-cut">Fini — Local-Only Finance</h2>
            <p className="fini-sub">
              A privacy-first personal finance app concept for India replacing cloud account aggregators with a walkable 2D hub, automated bank/UPI SMS review queues, on-device chat, and an encrypted local vault.
            </p>
            <p className="fini-disclosure">
              <strong>Build transparency:</strong> I directed the product concept, workflows, privacy boundaries, and UI/UX iteration through AI-assisted prototyping (not presented as hands-on native mobile coding).
            </p>
          </div>

          <div className="fini-tabs" role="tablist" aria-label="Fini prototype screens">
            {FINI_SCENES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === sceneIdx}
                className={`fini-tab ${idx === sceneIdx ? 'active' : ''}`}
                onClick={() => setSceneIdx(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="fini-info-card" aria-live="polite">
            <h3 className="heading-case">{scene.title}</h3>
            <p>{scene.caption}</p>
            <div className="kv-list fini-kv">
              {scene.facts.map((f) => (
                <div key={f.label} className="kv-row">
                  <span className="fini-kv-key">{f.label}</span>
                  <span className="kv-val">{f.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="tag-list">
            {['Product Design', 'AI-Assisted Prototype', 'Local-Only UX', 'Privacy Redaction', 'India UPI Flows'].map((tg) => (
              <span key={tg} className="tag tag-fini">
                {tg}
              </span>
            ))}
          </div>

          <div className="fini-actions">
            <a
              href="https://github.com/KarthikeyaSuppa/fini"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-fini"
            >
              <span>View Repo &amp; All 13 Screens</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <div className="scene-nav-arrows">
              <button
                type="button"
                className="icon-btn fini-icon-btn"
                aria-label="Previous Fini screen"
                onClick={() => step(-1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn fini-icon-btn"
                aria-label="Next Fini screen"
                onClick={() => step(1)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="fini-phone-col">
          <div className="fini-phone-frame">
            <img ref={phoneRef} src={scene.image} alt={scene.alt} />
          </div>
          <span className="mono-meta" style={{ color: 'var(--fini-muted)', textAlign: 'center' }}>
            Screen {sceneIdx + 1} / {FINI_SCENES.length} · Balances &amp; bank details blurred
          </span>
        </div>
      </div>
    </section>
  );
}
