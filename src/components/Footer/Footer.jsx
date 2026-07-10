import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            I<span>D</span>
          </a>
          <p>Software Engineering Undergraduate focused on full-stack development, AI/ML, mobile apps, and REST APIs.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <div className="footer-links-list">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-social">
          <h4>Connect</h4>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/induranga-dilshan-97a2b5252/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/Induranga2003" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="mailto:indurangadilshan2003@gmail.com" aria-label="Email"><FiMail /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Induranga Dilshan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
