import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            I<span>D</span>
          </a>
          <p>Building digital experiences with passion & precision.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <div className="footer-links-list">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-social">
          <h4>Connect</h4>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/induranga-dilshan-97a2b5252/" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/Induranga2003" aria-label="GitHub"><FaGithub /></a>
            <a href="mailto:indurangadilshan2003@gmail.com" aria-label="Email"><FaEnvelope /></a>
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
