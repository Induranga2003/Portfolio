import React, { useState } from 'react';
import { FiSend, FiMapPin, FiMail, FiPhone, FiArrowRight } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2>Get In Touch</h2>
          <div className="divider" />
          <p>Interested in offering an internship or collaboration? Let's connect.</p>
        </div>

        <div className="contact-grid">
          {/* Info Side */}
          <div className="contact-info">
            <h3>Let's Talk</h3>
            <p>
              I'm actively looking for internship opportunities in software
              engineering. Feel free to reach out if you'd like to connect!
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <FiMail />
                </div>
                <div>
                  <strong>Email</strong>
                  <span>indurangadilshan2003@gmail.com</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <FiPhone />
                </div>
                <div>
                  <strong>Phone</strong>
                  <span>+94 71 968 8602</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <FiMapPin />
                </div>
                <div>
                  <strong>Location</strong>
                  <span>313/42, Walawwatta, Gampaha, Sri Lanka</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message <FiSend />
            </button>

            {submitted && (
              <p className="form-success">Thank you! Your message has been sent.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
