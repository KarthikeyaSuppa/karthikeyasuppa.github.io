import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ARTICLES, CERTS, PUBLICATION, STACK_GROUPS } from '../data/portfolioData';

export function CredentialsSection() {
  const [series, setSeries] = useState<'vibe' | 'gcp'>('vibe');
  const visibleArticles = ARTICLES.filter((a) => a.series === series);

  return (
    <section id="credentials" className="paper-surface section-pad">
      <div className="container">
        <div className="cred-grid">
          <div className="cred-block director-rule">
            <h2 className="display-section">Published Research</h2>
            <p className="heading-sub" style={{ color: 'var(--paper-text-primary)' }}>
              {PUBLICATION.title}
            </p>
            <p>{PUBLICATION.meta}</p>
            <span className="mono-meta" style={{ color: 'var(--accent-director-dark)' }}>
              DOI: {PUBLICATION.doi}
            </span>
            <div>
              <a
                href={PUBLICATION.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Read CRC Press Chapter</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="cred-block">
            <div className="series-head">
              <h2 className="display-section">Medium Writing (11)</h2>
              <div className="series-tabs" role="tablist" aria-label="Article series">
                <button
                  type="button"
                  role="tab"
                  aria-selected={series === 'vibe'}
                  className={`series-tab ${series === 'vibe' ? 'active' : ''}`}
                  onClick={() => setSeries('vibe')}
                >
                  VIBE Series (6)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={series === 'gcp'}
                  className={`series-tab ${series === 'gcp' ? 'active' : ''}`}
                  onClick={() => setSeries('gcp')}
                >
                  Vertex AI (5)
                </button>
              </div>
            </div>

            <div className="article-list">
              {visibleArticles.map((art) => (
                <a
                  key={art.url}
                  href={art.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-row"
                >
                  <span>{art.title}</span>
                  <span className="mono-meta article-date">{art.date}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div id="stack" className="stack-edu-grid">
          <div className="cred-block">
            <h2 className="display-section">Technical Stack</h2>
            <div className="stack-groups">
              {STACK_GROUPS.map((grp) => (
                <div key={grp.title} className="stack-group">
                  <h3 className="heading-sub">{grp.title}</h3>
                  <p>{grp.items}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cred-block">
            <h2 className="display-section">Education &amp; Programs</h2>
            <div>
              <h3 className="heading-sub">
                B.Tech, CSE (Data Science) · 2021–2025 · CGPA 7.92
              </h3>
              <p style={{ marginTop: '6px' }}>
                KG Reddy College of Engineering &amp; Technology (JNTUH affiliated), Hyderabad. First-year team lead, 3D Printing Club.
              </p>
            </div>
            <div>
              <h3 className="heading-sub">Verified Programs &amp; Simulations</h3>
              <ul className="cert-list">
                {CERTS.map((c) => (
                  <li key={c.label}>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer">
                        {c.label}
                      </a>
                    ) : (
                      c.label
                    )}
                    {c.id ? <span className="mono-meta"> ({c.id})</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
