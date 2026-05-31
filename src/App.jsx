import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import ParticleNetwork from './components/ParticleNetwork';
import useScrollReveal from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <>
      {/* Full-page background effects */}
      <div className="global-bg">
        <ParticleNetwork />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-grid" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Raghav Khandelwal — Crafted with{' '}
          <span className="heart">♥</span> and lots of caffeine
        </p>
      </footer>
    </>
  );
}
