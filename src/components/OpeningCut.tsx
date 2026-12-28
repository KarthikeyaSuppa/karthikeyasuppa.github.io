import { useEffect, useRef } from 'react';
import { createTimeline, stagger, svg } from 'animejs';
import { PROFILE } from '../data/portfolioData';
import { prefersReducedMotion, safeScrollTo } from '../utils/motion';

export function OpeningCut() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!rootRef.current || prefersReducedMotion()) return;
    const scope = rootRef.current;
    const brackets = svg.createDrawable(scope.querySelectorAll('.bracket-path'));

    const tl = createTimeline({ defaults: { ease: 'outExpo' } });
    tl.add(
      scope.querySelectorAll('.hero-reveal'),
      {
        translateY: [22, 0],
        duration: 680,
        delay: stagger(75),
      },
      0,
    ).add(
      brackets,
      {
        draw: ['0 0', '0 1'],
        duration: 640,
        delay: stagger(70),
      },
      120,
    );

    return () => {
      tl.revert();
    };
  }, []);

  return (
    <section id="top" ref={rootRef} className="opening-cut">
      <div className="container opening-grid">
        <div className="opening-copy">
          <h1 className="display-hero hero-reveal">
            KARTHIKEYA
            <br />
            SUPPA
          </h1>

          <p className="body-lead opening-lead hero-reveal">{PROFILE.roleLine}</p>

          <div className="hero-actions hero-reveal">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => safeScrollTo('system-map')}
            >
              Explore System Map
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => safeScrollTo('contact')}
            >
              Resume &amp; Contact
            </button>
          </div>

          <div className="proof-strip hero-reveal" aria-label="Career highlights">
            {PROFILE.proofAnchors.map((item) => (
              <div key={item.value} className="proof-item">
                <span className="proof-value">{item.value}</span>
                <span className="proof-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="portrait-col hero-reveal">
          <div className="portrait-gate">
            <img
              src="/images/portrait.png"
              alt="Portrait of Karthikeya Suppa wearing glasses and a dark plaid blazer against a warm amber backdrop"
              loading="eager"
            />
            <svg
              className="portrait-brackets"
              viewBox="0 0 240 240"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path className="bracket-path" d="M10 34V10H34" stroke="#D42A1F" strokeWidth="4" />
              <path className="bracket-path" d="M206 10H230V34" stroke="#0E0F12" strokeWidth="4" />
              <path className="bracket-path" d="M10 206V230H34" stroke="#0E0F12" strokeWidth="4" />
              <path className="bracket-path" d="M206 230H230V206" stroke="#D42A1F" strokeWidth="4" />
            </svg>
          </div>
          <div className="portrait-meta mono-meta">
            <span className="portrait-meta-loc">Bengaluru, India</span>
            <span className="portrait-meta-status">{PROFILE.availability}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
