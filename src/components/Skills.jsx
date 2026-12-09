import { skills, techStack } from '../data.js';

// Logos for skill chips, taken from the tech stack plus a few related names.
const LOGOS = {
  ...Object.fromEntries(techStack.map((t) => [t.name, t.icon])),
  'Redux Toolkit': './tech/redux.svg',
  'Redux Persist': './tech/redux.svg',
  Firestore: './tech/firebase.svg',
  Socket: './tech/socketio.svg',
  'Apple Subscription': './tech/apple.svg',
  'Apple Pay': './tech/apple.svg',
  'Apple Login': './tech/apple.svg',
};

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
              <div className="skill__head">
                <span className="skill__badge" aria-hidden="true">{g.icon}</span>
                <div>
                  <h3>{g.group}</h3>
                  <span className="skill__count">{g.items.length} skills</span>
                </div>
              </div>
              <div className="tags">
                {g.items.map((s, j) => (
                  <span className="tag" key={s} style={{ '--j': j }}>
                    {LOGOS[s] && <img src={LOGOS[s]} alt="" />}
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
