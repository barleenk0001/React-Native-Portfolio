import { profile, projects } from '../data.js';

export default function Hero() {
  const appRows = projects.slice(0, 3);
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          {profile.available && (
            <span className="pill">
              <span className="dot" /> Open to new opportunities
            </span>
          )}
          <h1>
            Hi, I’m {profile.name}.
            <br />
            <span className="gradient-text">{profile.role}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__cta">
            <a href="#projects" className="btn">View my work</a>
            <a href="#contact" className="btn btn--ghost">Get in touch</a>
          </div>
          <p className="hero__location">📍 {profile.location}</p>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="phone-wrap">
          {/* girl peeking out from behind the phone; her fingers sit on a separate layer in front */}
          <picture>
            <source srcSet="./girl.webp" type="image/webp" />
            <img src="./girl.png" alt="" className="girl" aria-hidden="true" />
          </picture>
          <div className="phone">
            <div className="phone__notch" />
            <div className="phone__screen" style={{ '--a': '#0d9488', '--b': '#34d399' }}>
              <div className="mock__header">
                <span>My apps 👋</span>
                <span className="mock__avatar" />
              </div>
              <div className="mock__card">
                <small>Shipped to</small>
                <strong>iOS + Android</strong>
                <div className="mock__bars">
                  {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                    <span key={i} style={{ height: `${h}%`, '--i': i }} />
                  ))}
                </div>
              </div>
              {appRows.map((p) => (
                <div className="mock__row" key={p.title}>
                  <span className="mock__icon">
                    {p.icons?.length ? <img src={p.icons[0]} alt="" /> : p.icon}
                  </span>
                  <span>{p.title}</span>
                  <span className="mock__amt">{p.links.length ? 'Live' : 'Built'}</span>
                </div>
              ))}
            </div>
          </div>
          <img src="./girl-hand.png" alt="" className="girl girl--front" aria-hidden="true" />
          </div>
          <div className="float float--1">⚛️ React Native</div>
          <div className="float float--2">📱 iOS + Android</div>
        </div>
      </div>
    </section>
  );
}
