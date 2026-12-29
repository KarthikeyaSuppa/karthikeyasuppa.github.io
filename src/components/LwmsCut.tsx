import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { LWMS_SCENES } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';

export function LwmsCut() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const frameRef = useRef<HTMLImageElement | null>(null);
  const scene = LWMS_SCENES[sceneIdx];

  useEffect(() => {
    if (!frameRef.current || prefersReducedMotion()) return;
    animate(frameRef.current, {
      scale: [1.03, 1],
      opacity: [0.45, 1],
      duration: 400,
      ease: 'outExpo',
    });
  }, [sceneIdx]);

  const step = (dir: -1 | 1) => {
    setSceneIdx((prev) => (prev + dir + LWMS_SCENES.length) % LWMS_SCENES.length);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <section
      id="lwms"
      className="kraft-surface section-pad"
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <h2 className="display-cut">LWMS (SwiftStore) — Warehouse Platform</h2>
            <p className="kraft-sub">
              Enterprise Logistics Warehouse Management System built with Java 21, Spring Boot 3.5.5, 6-role Spring Security RBAC, JPA/MySQL, and Thymeleaf across 14 live UI views, 10 REST controllers, 26 DTOs, and 11 business services.
            </p>
          </div>
          <span className="mono-meta" style={{ color: 'var(--kraft-accent)' }}>
            Public repo · Live H2 demo captures
          </span>
        </div>

        <div className="scene-switcher" role="tablist" aria-label="LWMS interface screens">
          {LWMS_SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === sceneIdx}
              className={`kraft-tab ${idx === sceneIdx ? 'active' : ''}`}
              onClick={() => setSceneIdx(idx)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="gringotts-stage">
          <div className="kraft-frame">
            <img ref={frameRef} src={scene.image} alt={scene.alt} />
          </div>

          <div className="kraft-info">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="mono-meta" style={{ color: 'var(--kraft-accent)' }}>
                Real UI Capture · Synthetic Warehouse Seed Data
              </span>
              <h3 className="heading-case">{scene.title}</h3>
              <p>{scene.caption}</p>

              <div className="kv-list kraft-kv">
                {scene.facts.map((f) => (
                  <div key={f.label} className="kv-row">
                    <span className="kraft-kv-key">{f.label}</span>
                    <span className="kv-val">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="https://github.com/KarthikeyaSuppa/lwms"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-kraft"
              >
                <span>View Repo &amp; 14 Screens</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <div className="scene-nav-arrows">
                <button
                  type="button"
                  className="icon-btn kraft-icon-btn"
                  aria-label="Previous LWMS screen"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-btn kraft-icon-btn"
                  aria-label="Next LWMS screen"
                  onClick={() => step(1)}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="filmstrip-thumbs" aria-label="LWMS scene thumbnails">
          {LWMS_SCENES.slice(0, 4).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`kraft-thumb-btn ${idx === sceneIdx ? 'active' : ''}`}
              onClick={() => setSceneIdx(idx)}
            >
              <img src={item.image} alt="" loading="lazy" />
              <span className="kraft-thumb-caption">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="tag-list">
          {['Java 21', 'Spring Boot 3.5.5', 'Spring Security RBAC', 'JPA / Hibernate', 'MySQL', 'Thymeleaf', 'REST APIs', '26 DTOs'].map((tg) => (
            <span key={tg} className="tag tag-kraft">
              {tg}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
