import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GRINGOTTS_SCENES } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';

export function GringottsCut() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const frameRef = useRef<HTMLImageElement | null>(null);
  const scene = GRINGOTTS_SCENES[sceneIdx];

  useEffect(() => {
    if (!frameRef.current || prefersReducedMotion()) return;
    animate(frameRef.current, {
      scale: [1.03, 1],
      opacity: [0.45, 1],
      duration: 420,
      ease: 'outExpo',
    });
  }, [sceneIdx]);

  const step = (dir: -1 | 1) => {
    setSceneIdx((prev) => (prev + dir + GRINGOTTS_SCENES.length) % GRINGOTTS_SCENES.length);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <section
      id="gringotts"
      className="copper-surface section-pad"
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <h2 className="display-cut">Gringotts — Digital Banking</h2>
            <p className="copper-sub">
              Full-stack Java 21 / Spring Boot 4 + React 19 banking app with stateless HS256 JWT auth, multi-account and card lifecycles, transactional transfers, beneficiary limits, and CSV exports.
            </p>
          </div>
          <span className="mono-meta" style={{ color: 'var(--copper-accent)' }}>
            Private repo · Synthetic demo screenshots
          </span>
        </div>

        <div className="scene-switcher" role="tablist" aria-label="Gringotts interface scenes">
          {GRINGOTTS_SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === sceneIdx}
              className={`scene-tab ${idx === sceneIdx ? 'active' : ''}`}
              onClick={() => setSceneIdx(idx)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="gringotts-stage">
          <div className="gringotts-frame">
            <img ref={frameRef} src={scene.image} alt={scene.alt} />
          </div>

          <div className="gringotts-info">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="mono-meta" style={{ color: 'var(--accent-keyframe)' }}>
                Real UI Capture · Synthetic Demo Data
              </span>
              <h3 className="heading-case">{scene.title}</h3>
              <p>{scene.caption}</p>

              <div className="kv-list">
                {scene.facts.map((f) => (
                  <div key={f.label} className="kv-row">
                    <span className="kv-key">{f.label}</span>
                    <span className="kv-val">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <span className="mono-meta" style={{ color: 'var(--copper-accent)' }}>
                Scene {sceneIdx + 1} / {GRINGOTTS_SCENES.length}
              </span>
              <div className="scene-nav-arrows">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous Gringotts screen"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Next Gringotts screen"
                  onClick={() => step(1)}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="filmstrip-thumbs" aria-label="Scene thumbnails">
          {GRINGOTTS_SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`thumb-btn ${idx === sceneIdx ? 'active' : ''}`}
              onClick={() => setSceneIdx(idx)}
            >
              <img src={item.image} alt="" loading="lazy" />
              <span className="thumb-caption">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="tag-list">
          {['Java 21', 'Spring Boot 4.0', 'Spring Security', 'HS256 JWT', 'JPA / MySQL', 'React 19', 'Vite', 'JUnit & Mockito'].map((tg) => (
            <span key={tg} className="tag tag-copper">
              {tg}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
