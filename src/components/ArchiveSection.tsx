import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { REPOS } from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';

type FilterKey = 'all' | 'ai' | 'java' | 'data';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: `All (${REPOS.length})` },
  { key: 'ai', label: 'AI & RAG' },
  { key: 'java', label: 'Java & Spring' },
  { key: 'data', label: 'Data & Security' },
];

export function ArchiveSection() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [view, setView] = useState<'spread' | 'ledger'>('spread');
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? REPOS : REPOS.filter((r) => r.category === filter)),
    [filter],
  );

  const spotlightItems = view === 'spread' ? filtered.filter((r) => r.spotlight) : [];
  const ledgerItems = view === 'spread' ? filtered.filter((r) => !r.spotlight) : filtered;

  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return;
    const nodes = gridRef.current.querySelectorAll('.archive-anim');
    if (nodes.length) {
      animate(nodes, {
        translateY: [14, 0],
        opacity: [0.5, 1],
        duration: 380,
        delay: stagger(35),
        ease: 'outExpo',
      });
    }
  }, [filter, view]);

  return (
    <section id="archive" className="ink-surface section-pad">
      <div className="container">
        <div className="section-head-split">
          <div>
            <h2 className="display-cut">Systems &amp; Public Archive</h2>
            <p className="section-sub-ink">
              Browse visually or by name across all {REPOS.length} public engineering, RAG, and applied data repositories.
            </p>
          </div>

          <div className="archive-controls">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                className={`filter-pill ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
            <button
              type="button"
              className="filter-pill"
              aria-label={view === 'spread' ? 'Switch to Ledger list view' : 'Switch to Visual spread view'}
              onClick={() => setView((v) => (v === 'spread' ? 'ledger' : 'spread'))}
            >
              {view === 'spread' ? <List size={14} aria-hidden="true" /> : <LayoutGrid size={14} aria-hidden="true" />}
              <span>{view === 'spread' ? 'Ledger View' : 'Visual View'}</span>
            </button>
          </div>
        </div>

        <div ref={gridRef}>
          {spotlightItems.length > 0 && (
            <div className="spotlight-grid">
              {spotlightItems.map((repo) => (
                <article key={repo.id} className="spotlight-card archive-anim">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="spotlight-top">
                      <h3 className="heading-case">{repo.title}</h3>
                      <span className="mono-meta spotlight-kind">{repo.kindLabel}</span>
                    </div>
                    <p>{repo.summary}</p>
                    <div className="tag-list">
                      {repo.stack.map((tg) => (
                        <span key={tg} className="tag tag-ink">
                          {tg}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="spotlight-foot">
                    <span className="mono-meta" style={{ color: 'var(--ink-text-secondary)' }}>
                      {repo.license} License
                    </span>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      <span>View Repo</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {ledgerItems.length > 0 && (
            <div className="ledger-table" role="region" aria-label="Repository index">
              {ledgerItems.map((repo) => (
                <div key={repo.id} className="ledger-row archive-anim">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ledger-title"
                  >
                    <span>{repo.repoName}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <span className="ledger-summary">{repo.summary}</span>
                  <span className="mono-meta ledger-stack">{repo.stack.join(' · ')}</span>
                  <span className="mono-meta ledger-kind">
                    {repo.kindLabel} · {repo.license}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
