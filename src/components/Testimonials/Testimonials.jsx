import React from 'react';
import { FiStar } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Dr. Kamal Perera',
    role: 'Senior Lecturer, NSBM Green University',
    text: 'Induranga is one of the most dedicated students I\'ve had the pleasure of teaching. Their ability to grasp complex software engineering concepts and apply them in practical projects is impressive. A strong candidate for any internship role.',
    rating: 5,
  },
  {
    name: 'Samantha de Silva',
    role: 'Group Project Partner',
    text: 'Induranga led our group project with great organisation and technical skill. They were always willing to help team members, wrote clean code, and made sure we delivered a polished final product on time.',
    rating: 5,
  },
  {
    name: 'Ruwan Jayasekara',
    role: 'Freelance Client, Local Business Owner',
    text: 'Induranga built a beautiful and functional website for my small business. They were professional, responsive, and delivered exactly what I needed. Highly recommended for anyone looking for a talented young developer.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Testimonials</span>
          <h2>What People Say</h2>
          <div className="divider" />
          <p>What my lecturers, teammates, and clients say about working with me.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-quote">
                <FaQuoteLeft className="quote-icon" />
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-rating">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <FiStar key={j} className="star filled" />
                ))}
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {t.name.charAt(0)}
                </div>
                <div className="author-info">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
