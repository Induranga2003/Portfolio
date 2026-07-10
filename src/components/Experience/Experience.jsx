import React from 'react';
import { FiBookOpen, FiCheckCircle, FiUsers } from 'react-icons/fi';
import './Experience.css';

const education = [
  {
    title: 'B.Sc. (Hons) in Software Engineering',
    institution: 'University of Plymouth',
    period: '2023 - Present',
    details: [
      'Successfully completed all first-year modules during the 2023/2024 academic year with good grades.',
      'Successfully completed all second-year modules during the 2024/2025 academic year with good grades.',
      'Successfully completed the final-year examinations for the 2025/2026 academic year. Results are pending.',
    ],
  },
  {
    title: 'G.C.E. Advanced Level Examination',
    institution: '2022 (2023)',
    period: 'Results',
    results: [
      'Engineering Technology - B',
      'Information and Communication Technology - B',
      'Science for Technology - C',
    ],
  },
];

const activities = [
  'Member of the Association of Software Engineering at NSBM',
  'Actively involved in planning and coordinating university-level events',
  'Volunteered in university volunteer club activities',
  'Participated in team-based projects',
  'Assisted with administrative and coordination activities',
];

export default function Experience() {
  return (
    <section className="section bg-alt" id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Education</span>
          <h2>Academic Background & Activities</h2>
          <div className="divider" />
          <p>Formal education, examination results, and university-level involvement from my CV.</p>
        </div>

        <div className="education-layout">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card" key={item.title}>
                <div className="education-icon"><FiBookOpen /></div>
                <div className="education-content">
                  <div className="education-heading">
                    <span className="education-period">{item.period}</span>
                    <h3>{item.title}</h3>
                    <h4>{item.institution}</h4>
                  </div>

                  <ul className="education-details">
                    {(item.details || item.results).map((detail) => (
                      <li key={detail}>
                        <FiCheckCircle />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <aside className="activities-card" id="activities" aria-labelledby="activities-title">
            <div className="activities-icon"><FiUsers /></div>
            <span className="education-period">Extra-Curricular Activities</span>
            <h3 id="activities-title">Campus & Team Involvement</h3>
            <ul className="education-details">
              {activities.map((activity) => (
                <li key={activity}>
                  <FiCheckCircle />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
