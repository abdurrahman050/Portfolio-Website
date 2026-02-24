import React from 'react';
import projectsData from '../../data/projects';
import './ProjectDetail.css';

const scrollToSection = (sectionId) => {
  window.location.hash = '#/';
  setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 100);
};

const ProjectDetail = ({ projectId, onBack }) => {
  const project = projectsData.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="pd">
        <div className="pd-container">
          <p style={{ padding: '100px 0', textAlign: 'center', color: '#8b949e' }}>
            Project not found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pd">
      {/* Navbar */}
      <nav className="pd-nav">
        <div className="pd-container pd-nav__inner">
          <a href="#/" className="pd-nav__logo" onClick={onBack}>
            <span className="pd-nav__logo-text">Abdurrahman's Portfolio</span>
          </a>
          <div className="pd-nav__links">
            <a href="#/" className="pd-nav__link" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Projects</a>
            <a href="#/" className="pd-nav__link" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}>About</a>
            <a href="#/" className="pd-nav__link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
          </div>
        </div>
      </nav>

      <main className="pd-main">
        <div className="pd-container">
          {/* Hero */}
          <div className="pd-hero">
            <div className="pd-hero__text">
              <h1 className="pd-hero__title">{project.title}</h1>
              <p className="pd-hero__subtitle">{project.subtitle}</p>
            </div>
            {!project.hideLiveUrl && (
            <div className="pd-hero__actions">
              <a href={project.liveUrl} className="pd-hero__btn pd-hero__btn--primary" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                </svg>
                See Website
              </a>
            </div>
            )}
          </div>

          {/* Project Image */}
          <div className="pd-image">
            <img src={project.image} alt={project.title} />
          </div>

          {/* Two-Column Content */}
          <div className="pd-content">
            {/* Left Column */}
            <div className="pd-content__left">
              {/* Overview */}
              <div className="pd-section">
                <h2 className="pd-section__title">
                  <span className="pd-section__bar"></span>
                  Overview
                </h2>
                {project.overview.map((para, i) => (
                  <p className="pd-section__text" key={i}>{para}</p>
                ))}
              </div>

              {/* The Challenge */}
              <div className="pd-challenge">
                <h3 className="pd-challenge__title">
                  <span className="pd-challenge__icon">💡</span>
                  The Challenge
                </h3>
                <p className="pd-challenge__text">{project.challenge}</p>
              </div>

              {/* Key Features */}
              <div className="pd-section">
                <h2 className="pd-section__title">
                  <span className="pd-section__bar"></span>
                  Key Features
                </h2>
                <div className="pd-features">
                  {project.features.map((feat, i) => (
                    <div className="pd-feature" key={i}>
                      <svg className="pd-feature__icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" fill="rgba(59,130,246,0.15)" />
                        <path d="M8 12l3 3 5-5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="pd-feature__text">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="pd-content__right">
              {/* Tech Stack */}
              <div className="pd-techstack">
                <h3 className="pd-techstack__title">Tech Stack</h3>
                <div className="pd-techstack__tags">
                  {project.techStack.map((tech, i) => (
                    <span className="pd-techstack__tag" key={i}>{tech}</span>
                  ))}
                </div>
              </div>

              {/* Metadata */}
              <div className="pd-meta">
                <div className="pd-meta__row">
                  <span className="pd-meta__label">Project Date</span>
                  <span className="pd-meta__value pd-meta__value--accent">{project.projectDate}</span>
                </div>
                <div className="pd-meta__row">
                  <span className="pd-meta__label">Role</span>
                  <span className="pd-meta__value">{project.role}</span>
                </div>
                <div className="pd-meta__row">
                  <span className="pd-meta__label">Category</span>
                  <span className="pd-meta__value">{project.categoryLabel}</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="pd-footer">
        <div className="pd-container pd-footer__inner">
          <span className="pd-footer__copy">&copy; 2024 Abdurrahman's Portfolio. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDetail;
