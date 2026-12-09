import { skills } from '../data.js';

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Skills</p>
          <h2>My toolkit</h2>
        </div>
        <div className="skills">
          {skills.map((g, i) => (
            <div className="card skill reveal" key={g.group} style={{ '--i': i }}>
              <h3>{g.group}</h3>
              <div className="tags">
                {g.items.map((s, j) => (
                  <span className="tag" key={s} style={{ '--j': j }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
