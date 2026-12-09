import { profile } from '../data.js';
import CountUp from './CountUp.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about reveal">
        <div>
          <p className="eyebrow">About me</p>
          <h2>Turning ideas into apps people love to use</h2>
          {profile.about.map((p, i) => (
            <p key={i} className="muted">{p}</p>
          ))}
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong><CountUp value={s.value} className="gradient-text" /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
