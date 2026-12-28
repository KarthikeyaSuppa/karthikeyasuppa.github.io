import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, svg } from 'animejs';
import { ArrowRight } from 'lucide-react';
import { ARCS, type ArcNode } from '../data/portfolioData';
import { prefersReducedMotion, safeScrollTo } from '../utils/motion';

const EDGES: { from: ArcNode['id']; to: ArcNode['id']; d: string }[] = [
  { from: 'cts', to: 'local-ai', d: 'M254 98 C282 98 278 206 305 206' },
  { from: 'java', to: 'local-ai', d: 'M254 342 C282 342 278 234 305 234' },
  { from: 'cts', to: 'java', d: 'M139 144 L139 296' },
  { from: 'local-ai', to: 'rag', d: 'M535 206 C562 206 558 98 586 98' },
  { from: 'local-ai', to: 'writing', d: 'M535 234 C562 234 558 342 586 342' },
  { from: 'rag', to: 'writing', d: 'M701 144 L701 296' },
];

export function SystemMap() {
  const [activeId, setActiveId] = useState<ArcNode['id']>('local-ai');
  const stageRef = useRef<SVGSVGElement | null>(null);
  const inspectorRef = useRef<HTMLDivElement | null>(null);

  const activeArc = useMemo(
    () => ARCS.find((a) => a.id === activeId) ?? ARCS[1],
    [activeId],
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (stageRef.current) {
      const activePaths = stageRef.current.querySelectorAll('.edge-active');
      if (activePaths.length) {
        animate(svg.createDrawable(activePaths), {
          draw: ['0 0', '0 1'],
          duration: 540,
          ease: 'outExpo',
        });
      }
    }
    if (inspectorRef.current) {
      animate(inspectorRef.current, {
        translateY: [10, 0],
        opacity: [0.55, 1],
        duration: 360,
        ease: 'outExpo',
      });
    }
  }, [activeId]);

  const edgeIsActive = (from: ArcNode['id'], to: ArcNode['id']) =>
    from === activeId || to === activeId;

  return (
    <section id="system-map" className="ink-surface section-pad">
      <div className="container">
        <div className="section-head-split">
          <div>
            <h2 className="display-cut">Playable System Map</h2>
            <p className="section-sub-ink">
              Select any arc to re-route connected architectures, repositories, and Medium articles via Anime.js v4 SVG paths.
            </p>
          </div>
          <span className="mono-meta map-hint">Interactive graph · Click or Tab + Enter</span>
        </div>

        <div className="map-mobile-tabs" role="tablist" aria-label="Engineering arcs">
          {ARCS.map((arc) => (
            <button
              key={arc.id}
              type="button"
              role="tab"
              aria-selected={arc.id === activeId}
              className={`arc-chip ${arc.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(arc.id)}
            >
              {arc.shortTitle}
            </button>
          ))}
        </div>

        <div className="map-layout">
          <div className="map-stage" aria-label="Interactive architecture map">
            <svg
              ref={stageRef}
              className="map-svg"
              viewBox="0 0 840 440"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#242731" strokeWidth="1">
                <path d="M0 110H840M0 220H840M0 330H840M210 0V440M420 0V440M630 0V440" />
              </g>
              {EDGES.map((edge) => {
                const isAct = edgeIsActive(edge.from, edge.to);
                const isPrimary =
                  isAct &&
                  (edge.from === activeId || edge.to === activeId) &&
                  (edge.from === 'local-ai' || edge.to === 'local-ai'
                    ? edge.from === 'rag' || edge.to === 'rag'
                    : true);
                const strokeColor = !isAct
                  ? '#343846'
                  : isPrimary
                    ? '#D42A1F'
                    : '#E6A23C';
                return (
                  <path
                    key={`${edge.from}-${edge.to}`}
                    d={edge.d}
                    className={isAct ? 'edge-active' : undefined}
                    stroke={strokeColor}
                    strokeWidth={isAct ? 3.5 : 1.75}
                    strokeDasharray={isAct ? undefined : '6 6'}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>

            {ARCS.map((arc) => {
              const isActive = arc.id === activeId;
              const isLinked = !isActive && activeArc.connectedTo.includes(arc.id);
              return (
                <button
                  key={arc.id}
                  type="button"
                  onClick={() => setActiveId(arc.id)}
                  aria-pressed={isActive}
                  className={`map-node-btn ${isActive ? 'is-active' : ''} ${isLinked ? 'is-linked' : ''}`}
                  style={{
                    left: `${(arc.x / 840) * 100}%`,
                    top: `${(arc.y / 440) * 100}%`,
                    width: `${(arc.w / 840) * 100}%`,
                    height: `${(arc.h / 440) * 100}%`,
                  }}
                >
                  <span className="map-node-title">{arc.title}</span>
                  <span className="map-node-meta">{arc.meta}</span>
                </button>
              );
            })}
          </div>

          <aside ref={inspectorRef} className="map-inspector" aria-live="polite">
            <div className="inspector-top">
              <span className="mono-meta inspector-badge">{activeArc.badge}</span>
              <h3 className="heading-case">{activeArc.fullTitle}</h3>
              <p className="inspector-body">{activeArc.summary}</p>
              <p className="inspector-decision">
                <strong>Key decision:</strong> {activeArc.decision}
              </p>

              <div className="inspector-links">
                {activeArc.links.map((lk) => (
                  <button
                    key={lk.label}
                    type="button"
                    className="inspector-link-btn"
                    onClick={() => lk.targetSection && safeScrollTo(lk.targetSection)}
                  >
                    <span>{lk.label}</span>
                    <span className="inspector-link-meta">{lk.meta}</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="tag-list">
                {activeArc.stack.map((tg) => (
                  <span key={tg} className="tag tag-ink">
                    {tg}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-on-dark"
                onClick={() => safeScrollTo(activeArc.jumpTarget)}
              >
                <span>{activeArc.jumpLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
