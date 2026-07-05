import React from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Senior DevOps Engineer',
      company: 'Nasdaq',
      location: 'Andheri, India',
      duration: "April' 24 – Present",
      current: true,
      responsibilities: [],
    },
    {
      title: 'Build and Release Engineer',
      company: 'Calypso Technology Pvt Ltd',
      location: 'Andheri, India',
      duration: "Oct' 20 – April' 24",
      current: false,
      responsibilities: [],
    },
  ];

  const workAreas = [
    {
      title: 'Application Deployment & Automation',
      points: [
        'Deployed and maintained engineering productivity DevOps tools (Jenkins, Nexus, Artifactory) and infrastructure for 100+ R&D team members, enabling seamless build/release of Calypso software.',
        'Orchestrated the development and implementation of 20+ custom delivery pipelines using Jenkins, accelerating software release cycles by 80% and reducing deployment failures.',
        'Automated manual tasks and BAU activities with Python/shell scripting for developers, eliminating redundant work and boosting productivity by 80%.',
        'Enhanced developer experience by aligning 100+ local environments to production standards, which cut environment-related tickets by 70% and accelerated onboarding.',
      ],
    },
    {
      title: 'Security Solutions and Integration, Architecture Design, Tool Configuration',
      points: [
        'Managed critical system upgrades & migrations like Jenkins, Nexus2/3, Grafana, Prometheus, Influx DB, Artifactory for addressing security vulnerabilities and adopting new features.',
        'Led Okta Single Sign-On (SSO) integration across Jenkins, Nexus 3, SonarQube, and Artifactory, providing centralized authentication and enhancing security experience for 200+ users by 90%.',
        'Designed AWS architecture using EC2, S3, VPC, and Auto Scaling, supporting secure, high-availability containerized applications with Docker.',
        'Configured Ansible for automation, orchestration, and configuration management of Linux/Unix servers, ensuring compliance and 90% uptime.',
      ],
    },
    {
      title: 'System Stability & Monitoring',
      points: [
        'Implemented Grafana and Prometheus monitoring and alerting on Kubernetes clusters, reducing downtime by 30%, resolving 50+ incidents, and improving overall system availability by 50%.',
        'Developed and maintained 15+ real-time performance dashboards, providing system health insights.',
        'Aligned local environments with production standards, enhancing developer experience and overall system stability by 50%.',
        'Configured Stackstate APIs to streamline incident analysis and remediation planning, reducing downtime by 30%, resolving more than 50 incidents, enabling the IT team to respond to critical issues 30% faster.',
      ],
    },
    {
      title: 'Team Leadership & Customer Impact',
      points: [
        'Led a cross-functional team to improve customer satisfaction, driving 50% increase in positive feedback and 20% reduction in complaints.',
      ],
    },
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>
            Professional <span>Experience</span>
          </h2>
        </div>

        <div className="timeline" data-aos="fade-up">
          {experiences.map((exp, index) => (
            <div className={`timeline-item ${exp.current ? 'current' : ''}`} key={index}>
              <div className="timeline-dot">
                <FaBriefcase />
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-title">{exp.title}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                  </div>
                  <div className="timeline-meta">
                    <span className="meta-item">
                      <FaCalendarAlt /> {exp.duration}
                    </span>
                    <span className="meta-item">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  </div>
                </div>
                {exp.current && <span className="current-badge">Current</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="work-areas">
          {workAreas.map((area, index) => (
            <div
              className="work-area-card"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 className="work-area-title">{area.title}</h3>
              <ul className="work-area-points">
                {area.points.map((point, pIndex) => (
                  <li key={pIndex}>
                    <span className="point-arrow">▹</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;