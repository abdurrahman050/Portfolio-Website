import React, { useState } from 'react';
import './ExpNavbar.css';

const ExpNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="exp-navbar">
      <div className="exp-container exp-navbar__inner">
        <a href="/" className="exp-navbar__logo">
          <svg className="exp-navbar__logo-icon" width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#2563eb" />
            <path d="M9 8l5 6-5 6M15 20h5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="exp-navbar__logo-text">DevPortfolio</span>
        </a>

        <button
          className={`exp-navbar__hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`exp-navbar__menu ${menuOpen ? 'open' : ''}`}>
          <a href="/" className="exp-navbar__link" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#projects" className="exp-navbar__link" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#experience" className="exp-navbar__link exp-navbar__link--active" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" className="exp-navbar__link" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="#cv" className="exp-navbar__cta" onClick={() => setMenuOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
};

export default ExpNavbar;
