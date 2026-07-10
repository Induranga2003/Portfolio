import React from 'react';
import { FiMapPin, FiMail, FiPhone, FiSend } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const contactMethods = [
  {
    label: 'Email',
    value: 'indurangadilshan2003@gmail.com',
    href: 'mailto:indurangadilshan2003@gmail.com',
    icon: <FiMail />,
  },
  {
    label: 'Phone',
    value: '+94 71 968 8602',
    href: 'tel:+94719688602',
    icon: <FiPhone />,
  },
  {
    label: 'Location',
    value: 'Gampaha, Sri Lanka',
    href: null,
    icon: <FiMapPin />,
  },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2>Get In Touch</h2>
          <div className="divider" />
          <p>Open to software engineering, full-stack, AI/ML, and mobile development opportunities.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Contact Details</h3>
            <p>
              Reach me directly using the details below. Email and phone are clickable for quick contact.
            </p>

            <div className="contact-details">
              {contactMethods.map((item) => {
                const content = (
                  <>
                    <div className="contact-item-icon">{item.icon}</div>
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.value}</span>
                    </div>
                  </>
                );

                return item.href ? (
                  <a className="contact-item" href={item.href} key={item.label}>
                    {content}
                  </a>
                ) : (
                  <div className="contact-item" key={item.label}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="contact-panel">
            <span className="contact-panel-label">Professional Links</span>
            <h3>Connect Online</h3>
            <p>
              Explore my GitHub repositories, connect on LinkedIn, or send an email to start a conversation.
            </p>

            <div className="contact-actions">
              <a href="mailto:indurangadilshan2003@gmail.com" className="btn btn-primary">
                Email Me <FiSend />
              </a>
              <a href="https://github.com/Induranga2003" className="btn btn-outline" target="_blank" rel="noreferrer">
                GitHub <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/induranga-dilshan-97a2b5252/" className="btn btn-outline" target="_blank" rel="noreferrer">
                LinkedIn <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
