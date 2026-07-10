import React from 'react';
import { FiGithub, FiArrowUpRight } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'DNX',
    subtitle: 'AI-powered Vehicle Fault Detection & Emergency Mechanic Assistant',
    description:
      'Developed an AI-powered mobile diagnostic system integrating machine learning and LLM-based assistance to analyse vehicle faults and provide repair recommendations.',
    tags: ['Flutter', 'Dart', 'FastAPI', 'Python', 'Firebase', 'Firestore', 'scikit-learn', 'OpenAI API', 'Speech-to-Text'],
    repoUrl: 'https://github.com/Induranga2003/DNX',
    color: 'var(--primary)',
  },
  {
    title: '3D Furniture Store',
    subtitle: '3D Furniture Arrangement Designer Web Application',
    description:
      'Built an interactive 3D furniture visualisation platform that allows designers to preview products within real customer environments. Implemented real-time 3D rendering, secure user authentication and full-stack features to support seamless product visualisation and workflow management.',
    tags: ['React', 'Three.js', 'Vite', 'JavaScript', 'Tailwind CSS', 'Electron', 'Express.js', 'Node.js', 'MongoDB', 'GLTF Models', 'JWT', 'bcryptjs'],
    repoUrl: 'https://github.com/Induranga2003/ND-Store-3D-Space-Designer-Web-Application',
    color: 'var(--accent)',
  },
  {
    title: 'AQI Monitor',
    subtitle: 'Air Quality Monitoring & AQI Platform',
    description:
      'Developed a web-based air quality monitoring system delivering real-time AQI updates, pollution forecasting, historical data analysis and personalised health insights. Built a responsive interface with dynamic data visualisations to improve user understanding of environmental conditions.',
    tags: ['Laravel', 'PHP', 'Livewire', 'Blade', 'Vite', 'MySQL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Induranga2003/air-quality-dashboard',
    color: 'var(--success)',
  },
  {
    title: 'LUNA Music',
    subtitle: 'Music Sequencer Mobile Application',
    description:
      'Developed a Flutter music production application with an interactive step sequencer that allows users to create and edit beats, adjust tempo and select different instruments. Implemented a multi-screen user interface and integrated Firebase for backend services and data storage.',
    tags: ['Flutter', 'Dart', 'Provider', 'audioplayers', 'just_audio', 'Firebase'],
    repoUrl: 'https://github.com/Induranga2003/Luna-music-app',
    color: 'var(--warm)',
  },
  {
    title: 'Project Master',
    subtitle: 'Project Management System',
    description:
      'Developed a full-stack project management platform featuring task tracking, user authentication, real-time collaboration and RESTful API integration. Designed and implemented a scalable backend architecture with secure database operations to efficiently support and streamline team workflow management.',
    tags: ['Docker', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT', 'Nginx', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Induranga2003/Project-Master-Project-Management-System',
    color: 'var(--info)',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Projects</span>
          <h2>Featured Software Projects</h2>
          <div className="divider" />
          <p>Selected projects demonstrating full-stack development, AI/ML integration, mobile development, 3D interfaces, and REST API design.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title} style={{ '--project-color': project.color }}>
              <div className="project-index">{String(index + 1).padStart(2, '0')}</div>

              <div className="project-info">
                <div className="project-info-top">
                  <div>
                    <span className="project-kicker">{project.subtitle}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <a href={project.repoUrl} className="project-arrow" target="_blank" rel="noreferrer" aria-label={`View ${project.title} code on GitHub`}>
                    <FiArrowUpRight />
                  </a>
                </div>

                <p>{project.description}</p>

                <div className="project-tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a href={project.repoUrl} className="project-link" target="_blank" rel="noreferrer">
                    <FiGithub /> View Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
