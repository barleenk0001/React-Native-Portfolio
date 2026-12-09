import { experience } from '../data.js';

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Experience</p>
          <h2>Where I’ve worked</h2>
        </div>
        <div className="timeline reveal-group">
          {experience.map((job, i) => (
            <div className="timeline__item reveal" key={job.company + job.period} style={{ '--i': i }}>
              <div className="timeline__dot" />
              <div className="card">
                <div className="job__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="job__company">{job.company}</p>
                  </div>
                  <span className="job__period">{job.period}</span>
                </div>
                <ul className="job__points">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
