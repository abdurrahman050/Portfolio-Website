import React from 'react';
import WorkHistory from '../WorkHistory/WorkHistory';
import Skills from '../Skills/Skills';
import Education from '../Education/Education';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="container">
        {/* Hero Header */}
        <div className="experience__hero">
          <span className="experience__label">PROFESSIONAL JOURNEY</span>
          <h2 className="experience__title">Experience & Skills</h2>
          <p className="experience__desc">
            A dedicated software engineer focused on building scalable architecture and
            high-performance user experiences. Here is a summary of my technical
            expertise and career trajectory.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="experience__grid">
          <div className="experience__left">
            <WorkHistory />
          </div>
          <div className="experience__right">
            <Skills />
            <Education />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
