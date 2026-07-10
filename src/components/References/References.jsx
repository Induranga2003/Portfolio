import React from 'react';
import { FiBriefcase, FiMail, FiMapPin, FiUser } from 'react-icons/fi';
import './References.css';

const references = [
  {
    name: 'Mohamed Shafraz, Ph.D.',
    position: 'Senior Lecturer at NSBM',
    additionalRole: 'Head, Department of Software Engineering',
    email: 'shafraz@nsbm.ac.lk',
  },
  {
    name: 'Viraj Wickramasinghe',
    position: 'Senior Software Engineer at Synopsys, Inc.',
    location: '84 Hines Road, Kanata, Ontario K2K 3G3, Canada',
    email: 'wickramv@uwindsor.ca',
  },
];

export default function References() {
  return (
    <section className="section bg-alt" id="references">
      <div className="container">
        <div className="section-header">
          <span className="section-label">References</span>
          <h2>Professional References</h2>
          <div className="divider" />
          <p>Academic and professional references listed in my CV.</p>
        </div>

        <div className="references-grid">
          {references.map((ref) => (
            <article className="reference-card" key={ref.email}>
              <div className="reference-top">
                <div className="reference-avatar">{ref.name.charAt(0)}</div>
                <div className="reference-meta">
                  <h3>{ref.name}</h3>
                  <p className="reference-title"><FiBriefcase /> {ref.position}</p>
                  {ref.additionalRole && <p className="reference-company"><FiUser /> {ref.additionalRole}</p>}
                  {ref.location && <p className="reference-company"><FiMapPin /> {ref.location}</p>}
                </div>
              </div>

              <div className="reference-contact">
                <a href={`mailto:${ref.email}`} title={`Email ${ref.name}`}>
                  <FiMail /> <span>{ref.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
