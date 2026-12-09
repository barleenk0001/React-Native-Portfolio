import { useMemo, useState } from 'react';
import { projects } from '../data.js';

export default function Projects() {
  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))],
    []
  );
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Projects</p>
          <h2>Selected work</h2>
          <p className="muted">A few apps I’ve designed, built and shipped.</p>
        </div>

        <div className="filters reveal" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              className={`filter ${active === c ? 'filter--active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="projects reveal-group">
          {shown.map((p, i) => (
            <article className="card project" key={active + p.title} style={{ '--i': i }}>
              <div
                className="project__cover"
                style={{ '--a': p.accent[0], '--b': p.accent[1] }}
              >
                <div className={`app-icons ${p.icons?.length > 1 ? 'app-icons--pair' : ''}`}>
                  {p.icons?.length ? (
                    p.icons.map((src) => (
                      <img key={src} src={src} alt={`${p.title} app icon`} className="app-icon" loading="lazy" />
                    ))
                  ) : (
                    <span className="app-icon app-icon--emoji">{p.icon}</span>
                  )}
                </div>
                <span className="project__cat">{p.category}</span>
              </div>
              <div className="project__body">
                <h3>{p.title}</h3>
                {p.subtitle && <p className="project__subtitle">{p.subtitle}</p>}
                <p className="muted">{p.description}</p>
                <ul className="project__highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span className="tag tag--sm" key={t}>{t}</span>
                  ))}
                </div>
                {p.links.length > 0 && (
                  <div className="project__links">
                    {p.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
