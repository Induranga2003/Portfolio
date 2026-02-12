import React from 'react';
import { FaLinkedin, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import './References.css';

const references = [
  {
    name: 'Dr. Kamal Perera',
    title: 'Senior Lecturer – Software Engineering',
    company: 'NSBM Green University',
    relationship: 'Academic Supervisor',
    email: 'kamal.perera@nsbm.ac.lk',
    phone: '+94 11 544 5000',
    linkedin: '#',
  },
  {
    name: 'Ms. Nimesha Fernando',
    title: 'Lecturer – Web Technologies',
    company: 'NSBM Green University',
    relationship: 'Module Lecturer',
    email: 'nimesha.f@nsbm.ac.lk',
    phone: '+94 11 544 5000',
    linkedin: '#',
  },
  {
    name: 'Ruwan Jayasekara',
    title: 'Managing Director',
    company: 'RJ Enterprises',
    relationship: 'Freelance Client',
    email: 'ruwan@rjenterprises.lk',
    phone: '+94 77 123 4567',
    linkedin: '#',
  },
];

export default function References() {
  return (
    <section className="section bg-alt" id="references">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Trust & Credibility</span>
          <h2>Professional References</h2>
          <div className="divider" />
          <p>Academics and professionals who can vouch for my skills and character.</p>
        </div>

        <div className="references-grid">
          {references.map((ref, i) => (
            <div className="reference-card" key={i}>
              <div className="reference-top">
                <div className="reference-avatar">{ref.name.charAt(0)}</div>
                <div className="reference-meta">
                  <h3>{ref.name}</h3>
                  <p className="reference-title">{ref.title}</p>
                  <p className="reference-company">{ref.company}</p>
                </div>
              </div>
              <span className="reference-relationship">{ref.relationship}</span>
              <div className="reference-contact">
                <a href={`mailto:${ref.email}`} title="Email">
                  <FaEnvelope /> <span>{ref.email}</span>
                </a>
                <a href={`tel:${ref.phone}`} title="Phone">
                  <FaPhoneAlt /> <span>{ref.phone}</span>
                </a>
                <a href={ref.linkedin} title="LinkedIn" target="_blank" rel="noreferrer">
                  <FaLinkedin /> <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
