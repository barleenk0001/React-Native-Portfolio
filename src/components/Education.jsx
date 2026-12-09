import { education, achievements } from '../data.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Education</p>
          <h2>Education & achievements</h2>
        </div>
        <div className="edu">
          <div className="edu__list">
            {education.map((e, i) => (
              <div className="card edu__item reveal" key={e.degree} style={{ '--i': i }}>
                <div className="job__head">
                  <div>
                    <h3>{e.degree}</h3>
                    <p className="edu__school">{e.school}</p>
                    <p className="edu__detail">{e.detail}</p>
                  </div>
                  <span className="job__period">{e.period}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="card awards reveal" style={{ '--i': 1 }}>
            <h3>Achievements</h3>
            {achievements.map((a) => (
              <div className="award" key={a.title}>
                <span className="award__icon">🏆</span>
                <div>
                  <strong>{a.title}</strong>
                  <span>{a.detail} · {a.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
