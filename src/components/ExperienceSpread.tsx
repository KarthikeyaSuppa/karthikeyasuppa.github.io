import { EXPERIENCE } from '../data/portfolioData';

export function ExperienceSpread() {
  return (
    <section id="experience" className="paper-surface section-pad">
      <div className="container exp-grid">
        <div className="exp-meta">
          <h2 className="display-cut">
            Production
            <br />
            Experience
          </h2>
          <p className="heading-sub exp-role">
            Cognizant Technology Solutions
            <br />
            Jr. Software Engineer · Jun 2025 – Present
            <br />
            Bengaluru, India
          </p>
          <p style={{ margin: 0, color: 'var(--paper-text-secondary)' }}>
            Working across regulated banking and payments engagements—pairing enterprise observability discipline with schema-safe LLM delivery toward Forward Deployed Engineering. Client names are intentionally omitted.
          </p>
        </div>

        <div className="exp-list">
          {EXPERIENCE.map((item) => (
            <article key={item.id} className="exp-item">
              <h3 className="heading-case">{item.title}</h3>
              <p>{item.body}</p>
              <div className="tag-list">
                {item.tags.map((tg) => (
                  <span key={tg} className="tag tag-paper">
                    {tg}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
