import React, { useState, useEffect } from 'react';
import { FiArrowDown, FiArrowRight } from 'react-icons/fi';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import profileImg from '../../assets/profile.jpg';
import './Hero.css';

const roles = [
  'Software Engineering Student',
  'AI/ML Enthusiast',
  'Full-Stack Builder',
  'Product-Minded Problem Solver',
];

const metrics = [
  { value: '04', label: 'featured projects' },
  { value: '3rd', label: 'year software engineering student' },
  { value: 'React + Node', label: 'preferred build stack' },
];

const focusPoints = [
  {
    label: 'Studying',
    text: 'BSc Software Engineering at University of Plymouth through NSBM Green University.',
  },
  {
    label: 'Strength',
    text: 'Turning ideas into clean, responsive, and easy-to-understand digital experiences.',
  },
  {
    label: 'Goal',
    text: 'Join an internship team where I can contribute early and grow through real product work.',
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
      } else {
        if (charIndex > 0) {
          setCharIndex((value) => value - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((value) => (value + 1) % roles.length);
        }
      }
    }, charIndex === current.length ? 1500 : isDeleting ? 40 : 70);

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="hero" id="about">
      <div className="hero-grid-bg" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-topline">
            <div className="hero-status">
              <span className="status-dot" />
              Open to Internship Opportunities
            </div>

            <div className="hero-role-pill">
              <span className="hero-role-label">Currently</span>
              <span className="hero-typing">{roles[roleIndex].slice(0, charIndex)}</span>
              <span className="cursor">|</span>
            </div>
          </div>

          <p className="hero-kicker">Software engineer portfolio</p>

          <h1 className="hero-name">
            I build thoughtful digital products that feel clear, fast, and ready for real teams.
          </h1>

          <p className="hero-bio">
            I am Induranga Dilshan, a third-year Software Engineering student who enjoys
            building polished web experiences with strong structure behind them. I care
            about clean UI, practical engineering decisions, AI/ML exploration, and
            contributing to teams that ship work with purpose.
          </p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Get in Touch <FiArrowRight />
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/induranga-dilshan-97a2b5252/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://github.com/Induranga2003" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="mailto:indurangadilshan2003@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>

          <div className="hero-metrics">
            {metrics.map((metric) => (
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
                <span className="badge-label">Open to</span>
                <strong>Internships</strong>
              </div>
            </div>

            <div className="hero-credibility-card">
              <p className="hero-card-label">Professional snapshot</p>
              <h2>Clear communication, clean execution, strong growth mindset.</h2>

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

      <a href="#skills" className="scroll-indicator" aria-label="Scroll down">
        <FiArrowDown />
        <span>Scroll</span>
      </a>
    </section>
  );
}
