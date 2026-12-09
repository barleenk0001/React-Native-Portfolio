import { useEffect, useRef, useState } from 'react';
import { projects } from '../data.js';

// Detail panel for one app. `index` is the app's position in `projects`; null means closed.
// Apps with `screens` get an image-only showcase of their phones; the others get a drawn
// phone mockup next to their details.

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

export default function ProjectModal({ index, onChange, onClose }) {
  const closeBtn = useRef(null);
  const open = index !== null;
  const p = open ? projects[index] : null;

  const [dir, setDir] = useState(0); // which way the last switch went, for the slide-in
  const [dragX, setDragX] = useState(0);
  const drag = useRef(null);

  const step = (d) => {
    setDir(d);
    onChange((index + d + projects.length) % projects.length);
  };

  // Swipe (touch) or drag (mouse) sideways to switch apps.
  const onPointerDown = (e) => {
    if (e.target.closest('a, button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { x: e.clientX, y: e.clientY, active: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      d.active = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.active) return;
    const dx = e.clientX - d.x;
    setDragX(0);
    if (Math.abs(dx) > 70) step(dx < 0 ? 1 : -1);
  };

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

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
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ '--a': p.accent[0], '--b': p.accent[1] }}
      >
        <button ref={closeBtn} className="pm__close" onClick={onClose} aria-label="Close">✕</button>

        {/* key restarts the slide-in when switching apps; it follows the finger while dragging */}
        <div
          key={p.title}
          className={`pm__slide ${dir > 0 ? 'pm__slide--next' : dir < 0 ? 'pm__slide--prev' : ''} ${dragX ? 'is-dragging' : ''}`}
          style={dragX ? { transform: `translateX(${dragX * 0.6}px)`, opacity: 1 - Math.min(Math.abs(dragX) / 600, 0.4) } : undefined}
        >
          {showcase ? (
            <Showcase p={p} />
          ) : (
            <div className="pm__body">
              <div className="pm__visual"><DrawnPhone p={p} /></div>
              <Details p={p} />
            </div>
          )}
        </div>

        <div className="pm__dots">
          {projects.map((x, i) => (
            <button
              key={x.title}
              className={i === index ? 'is-active' : ''}
              onClick={() => { setDir(i > index ? 1 : -1); onChange(i); }}
              aria-label={`Show ${x.title}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
