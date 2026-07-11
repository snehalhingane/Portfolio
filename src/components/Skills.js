import React from 'react';
import {
  FaPython, FaDocker, FaAws, FaGitAlt, FaGithub, FaJenkins, FaLinux,
} from 'react-icons/fa';
import {
  SiKubernetes, SiTerraform, SiAnsible, SiGrafana, SiPrometheus,
  SiMongodb, SiArgo, SiJira, SiGnubash,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc'; // For SonarQube alternative
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Scripting Languages',
      skills: [
        { name: 'Python', icon: <FaPython /> },
        { name: 'Shell/Bash', icon: <SiGnubash /> },
      ],
    },
    {
      title: 'Containerization & Orchestration',
      skills: [
        { name: 'Docker', icon: <FaDocker /> },
        { name: 'Kubernetes', icon: <SiKubernetes /> },
      ],
    },
    {
      title: 'Cloud Platform',
      skills: [
        { name: 'AWS', icon: <FaAws /> },
      ],
    },
    {
      title: 'CI/CD',
      skills: [
        { name: 'Jenkins', icon: <FaJenkins /> },
        { name: 'ArgoCD', icon: <SiArgo /> },
      ],
    },
    {
      title: 'Infrastructure as Code',
      skills: [
        { name: 'Terraform', icon: <SiTerraform /> },
        { name: 'Ansible', icon: <SiAnsible /> },
      ],
    },
    {
      title: 'Monitoring & Logging',
      skills: [
        { name: 'Grafana', icon: <SiGrafana /> },
        { name: 'Prometheus', icon: <SiPrometheus /> },
      ],
    },
    {
      title: 'Version Control',
      skills: [
        { name: 'Git', icon: <FaGitAlt /> },
        { name: 'GitHub', icon: <FaGithub /> },
      ],
    },
    {
      title: 'Code Quality & Other Tools',
      skills: [
        { name: 'SonarQube', icon: <VscCode /> }, // Changed icon
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'Jira', icon: <SiJira /> },
        { name: 'Linux', icon: <FaLinux /> },
      ],
    },
  ];

  const keySkills = [
    'Automation & Orchestration',
    'Containerization',
    'Infrastructure as Code',
    'CI/CD Pipeline Implementation',
    'Monitoring & Logging',
    'Configuration Management',
    'System Reliability & Performance Optimization',
    'Release & Deployment Management',
    'DevSecOps & Security Compliance',
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>
            Skills & <span>Technologies</span>
          </h2>
        </div>

        <div className="key-skills" data-aos="fade-up">
          <h3 className="subsection-title">Key Skills</h3>
          <div className="key-skills-grid">
            {keySkills.map((skill, index) => (
              <div className="key-skill-tag" key={index}>
                <span className="tag-dot"></span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="tools-section" data-aos="fade-up">
          <h3 className="subsection-title">Tools & Technologies</h3>
          <div className="skills-grid">
            {skillCategories.map((category, catIndex) => (
              <div
                className="skill-category"
                key={catIndex}
                data-aos="zoom-in"
                data-aos-delay={catIndex * 50}
              >
                <h4 className="category-title">{category.title}</h4>
                <div className="category-skills">
                  {category.skills.map((skill, skillIndex) => (
                    <div className="skill-item" key={skillIndex}>
                      <div className="skill-icon">{skill.icon}</div>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;