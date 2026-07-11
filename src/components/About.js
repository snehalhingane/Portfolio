import React from 'react';
import { FaServer, FaDocker, FaCloud, FaCogs, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import './About.css';

const About = () => {
  const highlights = [
    { icon: <FaCogs />, title: 'CI/CD Pipelines', desc: '50+ custom delivery pipelines built' },
    { icon: <FaDocker />, title: 'Containerization', desc: 'Docker & Kubernetes expertise' },
    { icon: <FaCloud />, title: 'Cloud (AWS)', desc: 'EC2, S3, VPC, Auto Scaling' },
    { icon: <FaServer />, title: 'Infrastructure', desc: 'Terraform & Ansible IaC' },
    { icon: <FaShieldAlt />, title: 'DevSecOps', desc: 'SSO, SonarQube, Security compliance' },
    { icon: <FaChartLine />, title: 'Monitoring', desc: 'Grafana, Prometheus, StackState' },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text" data-aos="fade-right">
            <p>
              I am a dedicated <span className="highlight">Senior DevOps Engineer</span> with{' '}
              <span className="highlight">5+ years</span> of experience in designing, implementing,
              and optimizing CI/CD pipelines. My expertise lies in improving system stability,
              automating software delivery, and enhancing team productivity through innovative
              automation solutions and strong collaboration skills.
            </p>
            <p>
              Currently working at <span className="highlight">Nasdaq</span>, previously at{' '}
              <span className="highlight">Calypso Technology Pvt Ltd</span>, I have successfully
              deployed and maintained engineering productivity DevOps tools for 100+ R&D team
              members, accelerating software release cycles by 80% and reducing deployment failures.
            </p>
            <p>
              I have a passion for automating processes, building robust infrastructure, and
              ensuring high availability of systems. My goal is to bridge the gap between
              development and operations, enabling faster and more reliable software delivery.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Pipelines Built</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100+</span>
                <span className="stat-label">Team Members Supported</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">80%</span>
                <span className="stat-label">Productivity Boost</span>
              </div>
            </div>
          </div>

          <div className="about-highlights" data-aos="fade-left">
            {highlights.map((item, index) => (
              <div
                className="highlight-card"
                key={index}
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="highlight-icon">{item.icon}</div>
                <div className="highlight-info">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;