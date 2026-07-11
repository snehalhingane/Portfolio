import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const titles = [
    'Senior DevOps Engineer',
    'CI/CD Specialist',
    'Cloud & Infrastructure Expert',
    'Automation Enthusiast',
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, titles]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `${process.env.PUBLIC_URL}/Snehal_Hingane_Resume.pdf`;
    link.download = 'Snehal_Hingane_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      
      // Clean URL by removing hash
      setTimeout(() => {
        window.history.pushState(null, '', `${process.env.PUBLIC_URL || '/Portfolio'}`);
      }, 100);
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content" data-aos="fade-right">
          <p className="hero-greeting">
            <span className="greeting-line"></span>
            Hello, I'm
          </p>
          <h1 className="hero-name">
            Snehal <span className="highlight">Hingane</span>
          </h1>
          <h2 className="hero-title">
            <span className="typed-text">{text}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-description">
            I am a dedicated Senior DevOps Engineer with <span className="highlight">5+ years</span> of 
            experience in designing, implementing, and optimizing CI/CD pipelines. My expertise lies in 
            improving system stability, automating software delivery, and enhancing team productivity 
            through innovative automation solutions.
          </p>

          <div className="hero-info">
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <span>Mumbai, India</span>
            </div>
            <div className="info-item">
              <FaPhone className="info-icon" />
              <span>+91-9702908458</span>
            </div>
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <span>snehalhingane1998@gmail.com</span>
            </div>
          </div>

          <div className="hero-cta">
            <button onClick={handleContactClick} className="btn-primary">
              Get In Touch
            </button>
            <button
              onClick={handleDownload}
              className="btn-secondary"
            >
              <FaDownload className="btn-icon" />
              Download CV
            </button>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/snehalhingane" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/snehal-hingane-a4b14217b/" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaLinkedin />
            </a>
            <a href="mailto:snehalhingane1998@gmail.com" className="social-link">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="hero-image" data-aos="fade-left">
          <div className="image-wrapper">
            <div className="image-border"></div>
            <img
              src={process.env.PUBLIC_URL + '/snehal.jpg'}
              alt="Snehal Hingane"
              className="profile-img"
            />
            <div className="image-dots"></div>
          </div>
          <div className="experience-badge">
            <span className="exp-number">5+</span>
            <span className="exp-text">Years Experience</span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll Down</p>
      </div>
    </section>
  );
};

export default Hero;