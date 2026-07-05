import React from 'react';
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaStar } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: 'B.E. – Information Technology',
      institution: 'Datta Meghe College of Engineering',
      location: 'Navi Mumbai',
      duration: '2017 – 2020',
      grade: 'CGPA: 8.5/10',
      icon: <FaGraduationCap />,
    },
    {
      degree: 'Diploma – Computer Engineering',
      institution: 'S. H. Jondhale Polytechnic',
      location: 'Dombivli',
      duration: '2014 – 2017',
      grade: 'CGPA: 8.3/10',
      icon: <FaUniversity />,
    },
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>
            <span>Education</span>
          </h2>
        </div>

        <div className="education-grid">
          {educationData.map((edu, index) => (
            <div
              className="education-card"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="edu-icon-wrapper">
                <div className="edu-icon">{edu.icon}</div>
              </div>

              <div className="edu-content">
                <h3 className="edu-degree">{edu.degree}</h3>
                <h4 className="edu-institution">{edu.institution}</h4>
                <p className="edu-location">{edu.location}</p>

                <div className="edu-details">
                  <span className="edu-detail">
                    <FaCalendarAlt />
                    {edu.duration}
                  </span>
                  <span className="edu-detail grade">
                    <FaStar />
                    {edu.grade}
                  </span>
                </div>
              </div>

              <div className="edu-decoration"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;