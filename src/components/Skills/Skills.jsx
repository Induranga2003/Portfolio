import React from 'react';
import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiCpu,
  FiCloud,
  FiLock,
  FiPenTool,
} from 'react-icons/fi';
import './Skills.css';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <FiCode />,
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C#', 'PHP', 'Dart'],
  },
  {
    title: 'Frontend Development',
    icon: <FiLayout />,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Vite', 'Three.js', 'Tailwind CSS', 'Flutter', 'React Native', 'Expo'],
  },
  {
    title: 'Backend Development',
    icon: <FiServer />,
    skills: ['Node.js', 'Express.js', 'Laravel', 'Spring Boot', 'RESTful APIs', 'API Development', 'Server-Side Development'],
  },
  {
    title: 'Databases',
    icon: <FiDatabase />,
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase Firestore', 'Supabase', 'Database Design', 'SQL'],
  },
  {
    title: 'AI and Machine Learning',
    icon: <FiCpu />,
    skills: ['Machine Learning', 'Artificial Intelligence', 'scikit-learn', 'OpenAI API', 'Hugging Face', 'AI Model Integration'],
  },
  {
    title: 'Cloud and DevOps',
    icon: <FiCloud />,
    skills: ['Docker', 'AWS', 'Git', 'GitHub', 'CI/CD', 'Linux', 'Postman'],
  },
  {
    title: 'Authentication and Security',
    icon: <FiLock />,
    skills: ['JWT', 'OAuth', 'Google OAuth', 'Secure API Design'],
  },
  {
    title: 'Design and Development Tools',
    icon: <FiPenTool />,
    skills: ['Figma', 'UI/UX Design', 'Responsive Design', 'Google Colab'],
  },
];

export default function Skills() {
  return (
    <section className="section bg-alt" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Technical Skills</span>
          <h2>Technologies I Work With</h2>
          <div className="divider" />
          <p>Skill categories from my software engineering, full-stack, mobile, AI/ML, and cloud-focused work.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article className="skill-category" key={category.title}>
              <div className="skill-category-header">
                <div className="skill-category-title">
                  <span className="skill-category-icon">{category.icon}</span>
                  <h3>{category.title}</h3>
                </div>
                <span className="skill-count">{category.skills.length}</span>
              </div>

              <div className="skill-badges">
                {category.skills.map((skill) => (
                  <span className="skill-badge" key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
