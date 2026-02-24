import React from 'react';
import profileImg from '../../assets/profile.jpeg';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            <span className="hero__badge-text">AVAILABLE FOR NEW PROJECTS</span>
          </div>

          <h1 className="hero__title">
            Abdurrahman{' '}
            Munir <span className="hero__title-accent">Software Developer</span>
          </h1>

          <p className="hero__description">
            Building scalable web applications with clean design and
            minimalist aesthetics. Focused on creating seamless user experiences
            and robust backend architectures.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="hero__btn hero__btn--secondary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero__image">
          <img
            src={profileImg}
            alt="Abdurrahman Munir"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
