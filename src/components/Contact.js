import React from 'react';
import { 
  FaEnvelope, 
  FaLinkedin, 
  FaGithub, 
  FaFilePdf, 
  FaMapMarkerAlt,
  FaPhone,
  FaCode,
  FaCloud,
  FaRocket,
  FaHandshake,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { 
  SiKubernetes, 
  SiJenkins,
  SiOpensourceinitiative 
} from 'react-icons/si';
import './Contact.css';

const Contact = () => {
  const interests = [
    {
      icon: <FaCode />,
      title: 'DevOps Engineering',
      description: 'CI/CD, Automation & Infrastructure'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Infrastructure',
      description: 'AWS, Terraform & Scalable Solutions'
    },
    {
      icon: <SiKubernetes />,
      title: 'Kubernetes & Observability',
      description: 'Container Orchestration & Monitoring'
    },
    {
      icon: <SiJenkins />,
      title: 'Build & Release Engineering',
      description: 'Pipeline Optimization & Deployment'
    },
    {
      icon: <SiOpensourceinitiative />,
      title: 'Open Source Collaboration',
      description: 'Contributing to DevOps Tools'
    }
  ];

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'snehalhingane1998@gmail.com',
      href: 'mailto:snehalhingane1998@gmail.com',
      display: 'snehalhingane1998@gmail.com'
    },
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '+91-9702908458',
      href: 'tel:+919702908458',
      display: '+91 9702908458'
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Mumbai, India',
      href: null,
      display: 'Mumbai, India'
    }
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/snehal-hingane-a4b14217b/',
      color: '#0077b5',
      isResume: false
    },
    {
      icon: <FaGithub />,
      label: 'GitHub',
      href: 'https://github.com/snehalhingane',
      color: '#333',
      isResume: false
    },
    {
      icon: <FaFilePdf />,
      label: 'Resume',
      href: `${process.env.PUBLIC_URL}/Snehal_Hingane_Resume.pdf`,
      color: '#ff6b6b',
      isResume: true
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>
            Get In <span>Touch</span>
          </h2>
        </div>

        <div className="contact-grid">
          {/* Left Side - Interests */}
          <div className="interests-section" data-aos="fade-right">
            <div className="interests-header">
              <FaHandshake className="handshake-icon" />
              <div>
                <h3>Let's Build Something Amazing!</h3>
                <p>I'm always interested in discussing:</p>
              </div>
            </div>

            <div className="interests-grid">
              {interests.map((interest, index) => (
                <div 
                  className="interest-card" 
                  key={index}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  <div className="interest-icon">
                    {interest.icon}
                  </div>
                  <div className="interest-content">
                    <h4>{interest.title}</h4>
                    <p>{interest.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Contact Info */}
          <div className="contact-info-section" data-aos="fade-left">
            <div className="contact-card">
              <h3 className="contact-card-title">
                <FaRocket className="title-icon" />
                Reach Out
              </h3>

              <div className="contact-details">
                {contactInfo.map((info, index) => (
                  <div className="contact-item" key={index}>
                    <div className="contact-item-icon">
                      {info.icon}
                    </div>
                    <div className="contact-item-content">
                      <span className="contact-label">{info.label}</span>
                      {info.href ? (
                        <a href={info.href} className="contact-value">
                          {info.display}
                        </a>
                      ) : (
                        <span className="contact-value">{info.display}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="social-links">
                <p className="social-title">Connect with me:</p>
                <div className="social-buttons">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="social-button"
                      target={social.isResume ? '_blank' : (social.href.startsWith('http') ? '_blank' : '_self')}
                      rel="noopener noreferrer"
                      style={{ '--hover-color': social.color }}
                    >
                      <span className="social-icon">{social.icon}</span>
                      <span className="social-label">{social.label}</span>
                      {social.isResume && <FaExternalLinkAlt className="external-icon" />}
                    </a>
                  ))}
                </div>
              </div>

              <div className="availability-badge">
                <span className="pulse-dot"></span>
                <span>Available for opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;