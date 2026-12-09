import { techStack } from '../data.js';

// Scrolling row of tech tiles under the hero. The tiles are repeated so the loop has no
// gap, even on wide screens; only the first copy is read by screen readers.
export default function Marquee() {
  return (
    <section className="tech" aria-labelledby="tech-title">
      <div className="container tech__head reveal">
        <h2 id="tech-title">Tech Stack</h2>
        <p className="muted">Technologies I work with to bring ideas to life.</p>
      </div>
      <div className="tech__marquee">
        <div className="tech__row">
          {[0, 1, 2].map((copy) => (
            <ul className="tech__track" key={copy} aria-hidden={copy > 0}>
              {techStack.map((t) => (
                <li className="tech__tile" key={t.name} title={t.name}>
                  <img src={t.icon} alt={copy === 0 ? t.name : ''} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
