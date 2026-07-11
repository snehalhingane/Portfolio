import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <button className="back-to-top" onClick={scrollToTop}>
          <FaArrowUp />
        </button>

        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-text">Snehal Hingane</span>
            <span className="logo-bracket">/&gt;</span>
          </div>

          <p className="footer-tagline">Senior DevOps Engineer | Building & Automating the Future</p>

          <div className="footer-socials">
            <a href="https://github.com/snehalhingane" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/snehal-hingane-a4b14217b/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:snehalhingane1998@gmail.com">
              <FaEnvelope />
            </a>
          </div>

          <div className="footer-divider"></div>

          <p className="footer-copyright">
            Designed & Built with <FaHeart className="heart-icon" /> by Snehal Hingane
          </p>
          <p className="footer-year">© {new Date().getFullYear()} All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;