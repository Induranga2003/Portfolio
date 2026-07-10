import React, { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Certifications from './components/Certifications/Certifications';
import References from './components/References/References';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

const aboutHighlights = [
  {
    title: 'Full-stack development',
    text: 'Frontend, backend, database, and API implementation using modern JavaScript and server-side frameworks.',
  },
  {
    title: 'AI/ML integration',
    text: 'Machine learning, OpenAI API, Hugging Face, and model-assisted application features.',
  },
  {
    title: 'Mobile and cloud',
    text: 'Flutter mobile apps, Firebase, Supabase, Docker, AWS, Git, and cloud-ready workflows.',
  },
];

const capabilityTags = [
  'Software Engineering Undergraduate',
  'Full-Stack Developer',
  'AI/ML Developer',
  'REST API Design',
  'Mobile Application Development',
  'Cloud Technologies',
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
      <Navbar />
      <main className="portfolio-main">
        <Hero />

        <section className="about-section reveal" id="about" aria-labelledby="about-title">
          <div className="container about-layout">
            <div className="about-copy">
              <span className="about-label">About Me</span>
              <h2 id="about-title">Software engineer focused on practical, scalable solutions.</h2>
              <p>
                Final-year Software Engineering undergraduate with hands-on experience in
                full-stack development, AI/ML integration, mobile application development, and
                REST API design. Skilled in building scalable software solutions using modern
                frameworks and cloud technologies, with a strong interest in solving real-world
                engineering problems.
              </p>
            </div>

            <div className="about-card-grid">
              {aboutHighlights.map((card) => (
                <article className="about-card" key={card.title}>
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
              Building across web, mobile, AI-assisted systems, APIs, databases, and deployment workflows.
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
        <div className="reveal"><Certifications /></div>
        <div className="reveal"><References /></div>
        <div className="reveal"><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}
