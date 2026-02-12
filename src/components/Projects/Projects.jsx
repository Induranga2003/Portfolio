import React from 'react';
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'Student Management System',
    description:
      'A full-stack web application built as a group project for managing student records, attendance, and grades with role-based access for admins and lecturers.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    image: null,
    liveUrl: '#',
    repoUrl: '#',
    color: 'var(--primary)',
  },
  {
    title: 'Online Food Ordering App',
    description:
      'A mobile-responsive food ordering platform with menu browsing, cart functionality, order tracking, and integrated payment simulation. Built during 2nd year.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    image: null,
    liveUrl: '#',
    repoUrl: '#',
    color: 'var(--accent)',
  },
  {
    title: 'Library Management System',
    description:
      'Desktop application for managing book inventory, member registrations, and borrowing/returning workflows. Developed using OOP principles in a 2nd year module.',
    tags: ['Java', 'MySQL', 'JavaFX'],
    image: null,
    liveUrl: '#',
    repoUrl: '#',
    color: 'var(--warm)',
  },
  {
    title: 'Weather Dashboard',
    description:
      'A personal project featuring real-time weather data, 5-day forecasts, and location-based search using OpenWeatherMap API with a clean, responsive UI.',
    tags: ['JavaScript', 'REST API', 'HTML/CSS'],
    image: null,
    liveUrl: '#',
    repoUrl: '#',
    color: 'var(--success)',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">My Work</span>
          <h2>Featured Projects</h2>
          <div className="divider" />
          <p>Academic and personal projects that demonstrate my technical abilities.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="project-card" key={i}>
              <div className="project-image">
                <div className="project-placeholder" style={{ '--project-color': project.color }}>
                  <span className="project-number">0{i + 1}</span>
                </div>
                <div className="project-overlay">
                  <a href={project.liveUrl} className="project-link" target="_blank" rel="noreferrer">
                    <FiExternalLink /> Demo
                  </a>
                  <a href={project.repoUrl} className="project-link project-link-outline" target="_blank" rel="noreferrer">
                    <FiGithub /> Code
                  </a>
                </div>
              </div>

              <div className="project-info">
                <div className="project-info-top">
                  <h3>{project.title}</h3>
                  <a href={project.liveUrl} className="project-arrow" target="_blank" rel="noreferrer">
                    <FiArrowUpRight />
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
