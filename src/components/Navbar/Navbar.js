import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar__container">
        <div className="navbar__logo">
          <a href="#/" className="navbar__logo-text" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Abdurrahman's Portfolio</a>
        </div>

        <button
          className={`navbar__hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar__links ${menuOpen ? 'open' : ''}`}>
          <a href="#experience" className="navbar__link" onClick={(e) => { e.preventDefault(); setMenuOpen(false); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}>Experience</a>
          <a href="#projects" className="navbar__link" onClick={(e) => { e.preventDefault(); setMenuOpen(false); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>Projects</a>
          <a href="#contact" className="navbar__link" onClick={(e) => { e.preventDefault(); setMenuOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
