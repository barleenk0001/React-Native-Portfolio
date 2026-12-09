import { useEffect, useRef } from 'react';
import { projects } from '../data.js';

// Detail panel for one app: its screens on the left, its details on the right.
// `index` is the app's position in `projects`; null means closed. Apps without `screens`
// get a drawn phone mockup instead.

// The app's real screens, side by side and overlapping. A plain screenshot (a string) is
// shown inside a drawn phone frame; { src, framed: true } already includes its own phone.
// `showcaseBg` (gradient colours) and `logo` are optional per app.
function Showcase({ p }) {
  const { screens, title, showcaseBg, logo } = p;
  const list = screens.map((s) => (typeof s === 'string' ? { src: s } : s));
  return (
    <div
      className={`pm-show ${showcaseBg ? 'pm-show--custom' : ''}`}
      data-count={Math.min(list.length, 4)}
      style={showcaseBg ? { background: `linear-gradient(160deg, ${showcaseBg.join(', ')})` } : undefined}
    >
      {logo && <img src={logo} alt={`${title} logo`} className="pm-show__logo" />}
      {list.slice(0, 4).map(({ src, framed }, i) => (
        <div
          key={src}
          className={`pm-show__phone ${framed ? 'pm-show__phone--framed' : 'pm-shot'}`}
          style={{ '--i': i }}
        >
          <img src={src} alt={`${title} screen ${i + 1}`} />
        </div>
      ))}
    </div>
  );
}

function DrawnPhone({ p }) {
  return (
    <div className="pm-phone" aria-hidden="true">
      <div className="pm-phone__notch" />
      <div className="pm-phone__screen">
        <div className="pm-phone__hero">
          {p.icons?.length ? (
            <img src={p.icons[0]} alt="" className="pm-phone__icon" />
          ) : (
            <span className="pm-phone__icon pm-emoji">{p.icon}</span>
          )}
          <strong>{p.title}</strong>
          {p.subtitle && <small>{p.subtitle}</small>}
        </div>
        {p.highlights.map((h, i) => (
          <div className="pm-phone__row" key={h} style={{ '--i': i }}>
            <span className="pm-phone__check">✓</span>
            {h}
          </div>
        ))}
        <div className="pm-phone__tabs">
          {['⌂', '⌕', '♡', '◉'].map((t, i) => (
            <span key={t} className={i === 0 ? 'is-active' : ''}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Details({ p }) {
  return (
    <div className="pm__info">
      {p.category && <span className="pm__cat">{p.category}</span>}
      <h3>{p.title}</h3>
      {p.subtitle && <p className="project__subtitle">{p.subtitle}</p>}
      {p.description && <p className="muted">{p.description}</p>}

      <h4>Highlights</h4>
      <ul className="project__highlights">
        {p.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>

      <h4>Built with</h4>
      <div className="tags">
        {p.tech.map((t) => <span className="tag tag--sm" key={t}>{t}</span>)}
      </div>

      {p.links.length > 0 ? (
        <div className="pm__links">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="btn btn--small">
              {l.label} ↗
            </a>
          ))}
        </div>
      ) : (
        <p className="pm__private">Not publicly listed yet.</p>
      )}
    </div>
  );
}

export default function ProjectModal({ index, onClose }) {
  const closeBtn = useRef(null);
  const open = index !== null;
  const p = open ? projects[index] : null;

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const showcase = p.screens?.length > 0;

  return (
    <div className="pm" onClick={onClose}>
      <div
        className={`pm__panel ${showcase ? 'pm__panel--show' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        onClick={(e) => e.stopPropagation()}
        style={{ '--a': p.accent[0], '--b': p.accent[1] }}
      >
        <button ref={closeBtn} className="pm__close" onClick={onClose} aria-label="Close">✕</button>
        <div className="pm__layout">
          {showcase ? <Showcase p={p} /> : <div className="pm__visual"><DrawnPhone p={p} /></div>}
          <Details p={p} />
        </div>
      </div>
    </div>
  );
}
