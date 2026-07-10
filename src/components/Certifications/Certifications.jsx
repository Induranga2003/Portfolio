import React from 'react';
import { FiAward, FiPlusCircle } from 'react-icons/fi';
import './Certifications.css';

const certifications = [
  {
    title: 'AI and Machine Learning Certifications',
    issuer: 'LinkedIn Learning',
    category: 'Artificial Intelligence and Machine Learning',
  },
];

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Certifications</span>
          <h2>Certifications & Achievements</h2>
          <div className="divider" />
          <p>A clean record of certifications and achievements, ready to expand as new credentials are added.</p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <article className="certification-card" key={cert.title}>
              <div className="certification-icon"><FiAward /></div>
              <div>
                <span className="certification-category">{cert.category}</span>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </div>
            </article>
          ))}

          <article className="certification-card certification-card-muted" aria-label="Future certificates placeholder">
            <div className="certification-icon"><FiPlusCircle /></div>
            <div>
              <span className="certification-category">Future Credential</span>
              <h3>Additional Certificates</h3>
              <p>This section is prepared for future certifications and achievements.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
