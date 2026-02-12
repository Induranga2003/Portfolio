import React, { useState, useEffect } from 'react';
import { FiArrowDown, FiArrowRight } from 'react-icons/fi';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import profileImg from '../../assets/profile.jpg';
import './Hero.css';

const roles = [
  'Software Engineering Student',
  'Full-Stack Developer',
  'Problem Solver',
  'Tech Enthusiast',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="hero" id="about">
      {/* Background grid pattern */}
      <div className="hero-grid-bg" />

      <div className="container hero-grid">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-status">
            <span className="status-dot" />
            Open to Internship Opportunities
          </div>
          <h1 className="hero-name">
            Induranga<br />
            <span className="hero-name-accent">Dilshan</span>
          </h1>
          <h2 className="hero-title">
            <span className="hero-typing">{roles[roleIndex].slice(0, charIndex)}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-bio">
            3rd Year Software Engineering student at the University of Plymouth
            (NSBM Green University), passionate about building clean,
            user-focused web and mobile applications. Currently seeking an
            internship to apply my skills in a real-world environment.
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
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <div className="hero-image-placeholder">
              <img src={profileImg} alt="Induranga Dilshan" className="hero-photo" />
            </div>
            <div className="hero-ring hero-ring-1" />
            <div className="hero-ring hero-ring-2" />

            {/* Floating badges */}
            <div className="hero-badge hero-badge-1">
              <span className="badge-icon">&#x1F4BB;</span>
              <span>Full-Stack</span>
            </div>
            <div className="hero-badge hero-badge-2">
              <span className="badge-icon">&#x26A1;</span>
              <span>React.js</span>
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
