import { useCallback, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Marquee from './components/Marquee.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import useReveal from './useReveal.js';
import useSpotlight from './useSpotlight.js';
import ScrollProgress from './components/ScrollProgress.jsx';
import ProjectModal from './components/ProjectModal.jsx';

export default function App() {
  useReveal();
  useSpotlight();
  const [selected, setSelected] = useState(null); // index into projects, or null
  const closeProject = useCallback(() => setSelected(null), []);
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects onSelect={setSelected} />
        <Experience />
        <Education />
        <Contact />
      </main>
      <ProjectModal index={selected} onClose={closeProject} />
    </>
  );
}
