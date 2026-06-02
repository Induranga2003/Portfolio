import React from 'react';
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'Student Management System',
    category: 'Academic team project',
    description:
      'A full-stack web application for managing student records, attendance, and grades through role-based workflows designed for admins and lecturers.',
    highlight: 'Built to simplify a multi-role academic workflow into one manageable interface.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    liveUrl: null,
    repoUrl: null,
    availability: 'Detailed walkthrough and source discussion available during interviews.',
    color: 'var(--primary)',
  },
  {
    title: 'Online Food Ordering App',
    category: 'Responsive UX build',
    description:
      'A responsive food ordering platform with menu browsing, cart handling, order tracking, and payment simulation designed around a clear user flow.',
    highlight: 'Focused on smooth customer interaction from browsing to checkout.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    liveUrl: null,
    repoUrl: null,
    availability: 'Project demo can be presented directly from the development build.',
    color: 'var(--accent)',
  },
  {
    title: 'Library Management System',
    category: 'Java desktop application',
    description:
      'Desktop application for inventory tracking, member registration, and borrowing workflows built with object-oriented design principles.',
    highlight: 'Demonstrates structured logic, CRUD flows, and practical Java application design.',
    tags: ['Java', 'MySQL', 'JavaFX'],
    liveUrl: null,
    repoUrl: null,
    availability: 'Code and architecture notes are available on request.',
    color: 'var(--warm)',
  },
  {
    title: 'Weather Dashboard',
    category: 'Personal API project',
    description:
      'A personal project featuring real-time weather data, 5-day forecasts, and location-based search using the OpenWeatherMap API.',
    highlight: 'Combines external API integration with a clean, responsive frontend experience.',
    tags: ['JavaScript', 'REST API', 'HTML/CSS'],
    liveUrl: null,
    repoUrl: null,
    availability: 'Ideal as a quick case study for API handling and interface structure.',
    color: 'var(--success)',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">My Work</span>
          <h2>Selected Case Studies</h2>
          <div className="divider" />
          <p>Projects chosen to show how I approach product thinking, interface quality, and implementation.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => {
            const hasLiveUrl = Boolean(project.liveUrl);
            const hasRepoUrl = Boolean(project.repoUrl);

            return (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <div className="project-placeholder" style={{ '--project-color': project.color }}>
                  <span className="project-number">0{i + 1}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-overlay">
                  {hasLiveUrl || hasRepoUrl ? (
                    <>
                      {hasLiveUrl && (
                        <a href={project.liveUrl} className="project-link" target="_blank" rel="noreferrer">
                          <FiExternalLink /> Demo
                        </a>
                      )}
                      {hasRepoUrl && (
                        <a href={project.repoUrl} className="project-link project-link-outline" target="_blank" rel="noreferrer">
                          <FiGithub /> Code
                        </a>
                      )}
                    </>
                  ) : (
                    <p className="project-overlay-note">{project.availability}</p>
                  )}
                </div>
              </div>

              <div className="project-info">
                <div className="project-info-top">
                  <div>
                    <span className="project-kicker">{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>

                  {hasLiveUrl ? (
                    <a href={project.liveUrl} className="project-arrow" target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                      <FiArrowUpRight />
                    </a>
                  ) : (
                    <span className="project-arrow project-arrow-static">Case Study</span>
                  )}
                </div>

                <p>{project.description}</p>

                <div className="project-highlight">
                  <strong>Why it matters</strong>
                  <p>{project.highlight}</p>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                {!hasLiveUrl && !hasRepoUrl && (
                  <p className="project-note">{project.availability}</p>
                )}
              </div>
            </article>
          );})}
        </div>
      </div>
    </section>
  );
}
