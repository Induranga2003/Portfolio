import React, { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Testimonials from './components/Testimonials/Testimonials';
import References from './components/References/References';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

const credibilityCards = [
  {
    title: 'Polished UI',
    text: 'Interfaces shaped for clarity, responsiveness, and a strong first impression.',
  },
  {
    title: 'Full-stack mindset',
    text: 'Comfortable moving between frontend experience, backend logic, APIs, and data.',
  },
  {
    title: 'Team-ready approach',
    text: 'I value communication, clean code, and steady iteration inside real product teams.',
  },
];

const capabilityTags = [
  'React',
  'Node.js',
  'Firebase',
  'Java',
  'REST APIs',
  'Responsive Design',
  'Problem Solving',
];

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-app">
      <div className="app-grid-lines" />
      <div className="app-orb app-orb-one" />
      <div className="app-orb app-orb-two" />
      <Navbar />
      <main className="portfolio-main">
        <Hero />

        <section className="proof-strip reveal" aria-labelledby="proof-strip-title">
          <div className="container proof-strip-layout">
            <div className="proof-strip-copy">
              <span className="proof-strip-label">Why this portfolio stands out</span>
              <h2 id="proof-strip-title">Built to communicate value quickly and professionally.</h2>
              <p>
                The goal is simple: make it easy for recruiters and engineering teams to see
                how I think, what I build, and how I can contribute.
              </p>
            </div>

            <div className="proof-strip-grid">
              {credibilityCards.map((card) => (
                <article className="proof-card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="capability-band reveal reveal-delay-1" aria-label="Core capabilities">
          <div className="container capability-band-layout">
            <p>
              I focus on products that look polished, feel intuitive, and stay maintainable as they grow.
            </p>

            <div className="capability-tags">
              {capabilityTags.map((tag) => (
                <span className="capability-tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </section>

        <div className="reveal reveal-delay-1"><Skills /></div>
        <div className="reveal"><Projects /></div>
        <div className="reveal"><Experience /></div>
        <div className="reveal"><Testimonials /></div>
        <div className="reveal"><References /></div>
        <div className="reveal"><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}
