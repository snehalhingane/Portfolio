import React from 'react';
import { FaProjectDiagram, FaCalendarAlt, FaTrophy } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Jenkins Upgrade & Observability Stack Upgrade',
      duration: '2026 – Present',
      current: true,
      achievement:
        'Successfully upgraded Jenkins and observability platform components with zero critical production incidents, improving platform stability and security.',
      tags: ['Jenkins', 'Observability', 'Upgrades', 'Security'],
    },
    {
      id: 2,
      title: 'A Real-Time CI/CD Pipeline on Jenkins with Gerrit',
      duration: '2024 – 2025',
      current: false,
      achievement:
        'Successfully delivered an end-to-end project related to integration & system design to manage Database, Server & Orchestration using Docker and to streamline the DevOps process.',
      tags: ['Jenkins', 'Gerrit', 'Docker', 'CI/CD', 'System Design'],
    },
    {
      id: 3,
      title: 'Observability Stack for DevOps',
      duration: '2023 – 2024',
      current: false,
      achievement:
        'Designed and implemented end-to-end monitoring solutions using Grafana & Prometheus, pinpointing the root causes of the system performance bottlenecks and ensuring consistent 90% uptime.',
      tags: ['Grafana', 'Prometheus', 'Monitoring', 'Dashboards'],
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>
            Key <span>Projects</span>
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className="project-card"
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="project-header">
                <div className="project-icon">
                  <FaProjectDiagram />
                </div>
                <div className="project-meta">
                  <span className="project-number">
                    Project {String(project.id).padStart(2, '0')}
                  </span>
                  {project.current && <span className="project-badge">Ongoing</span>}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>

              <div className="project-duration">
                <FaCalendarAlt />
                <span>{project.duration}</span>
              </div>

              <div className="project-achievement">
                <div className="achievement-header">
                  <FaTrophy />
                  <span>Key Achievement</span>
                </div>
                <p>{project.achievement}</p>
              </div>

              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span className="project-tag" key={tagIndex}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;