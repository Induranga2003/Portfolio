import React, { useState, useEffect } from 'react';
import { FiArrowDown, FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import profileImg from '../../assets/profile.jpg';
import './Hero.css';

const roles = [
  'Software Engineering Undergraduate',
  'Full-Stack Developer',
  'AI/ML Developer',
];

const snapshots = [
  { value: 'Final-year', label: 'Software Engineering undergraduate' },
  { value: '05', label: 'featured academic and personal projects' },
  { value: 'AI + Full Stack', label: 'core development focus' },
];

const focusPoints = [
  {
    label: 'Education',
    text: 'B.Sc. (Hons) in Software Engineering at the University of Plymouth.',
  },
  {
    label: 'Development',
    text: 'Full-stack, mobile, AI/ML, REST API, database, and cloud-focused application work.',
  },
  {
    label: 'Interest',
    text: 'Solving real-world engineering problems through scalable and maintainable software.',
  },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex((value) => value + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charIndex > 0) {
        setCharIndex((value) => value - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((value) => (value + 1) % roles.length);
      }
    }, charIndex === current.length ? 1500 : isDeleting ? 40 : 70);

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero-grid-bg" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-topline">
            <div className="hero-status">
              <span className="status-dot" />
              Software Engineering Undergraduate
            </div>

            <div className="hero-role-pill">
              <span className="hero-role-label">Also</span>
              <span className="hero-typing">{roles[roleIndex].slice(0, charIndex)}</span>
              <span className="cursor">|</span>
            </div>
          </div>

          <p className="hero-kicker">Full-Stack Developer | AI/ML Developer</p>

          <h1 className="hero-name">Induranga Dilshan</h1>

          <p className="hero-title">Software Engineering Undergraduate</p>

          <p className="hero-bio">
            Final-year Software Engineering undergraduate with hands-on experience in full-stack
            development, AI/ML integration, mobile application development, and REST API design.
          </p>

          <div className="hero-cta" aria-label="Primary actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a href="/Induranga-Dilshan-CV.pdf" className="btn btn-outline" download>
              Download CV <FiDownload />
            </a>
            <a href="https://github.com/Induranga2003" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              GitHub <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/induranga-dilshan-97a2b5252/" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              LinkedIn <FaLinkedin />
            </a>
            <a href="#contact" className="btn btn-accent">
              Contact Me <FiMail />
            </a>
          </div>

          <div className="hero-metrics">
            {snapshots.map((metric) => (
              <div className="hero-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-profile-card">
            <div className="hero-image-panel">
              <div className="hero-image-placeholder">
                <img src={profileImg} alt="Induranga Dilshan" className="hero-photo" />
              </div>

              <div className="hero-badge hero-badge-1">
                <span className="badge-label">Based in</span>
                <strong>Gampaha, Sri Lanka</strong>
              </div>
            </div>

            <div className="hero-credibility-card">
              <p className="hero-card-label">Professional snapshot</p>
              <h2>Full-stack, AI/ML, mobile, and API-focused software engineering work.</h2>

              <div className="hero-focus-list">
                {focusPoints.map((point) => (
                  <div className="hero-focus-item" key={point.label}>
                    <span>{point.label}</span>
                    <p>{point.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to about section">
        <FiArrowDown />
        <span>Scroll</span>
      </a>
    </section>
  );
}

