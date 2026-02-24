import React from 'react';
import './Education.css';

const Education = () => {
  return (
    <div className="education">
      <div className="education__header">
        <span className="education__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
          </svg>
        </span>
        <h2 className="education__title">Education</h2>
      </div>

      <div className="education__card">
        <div className="education__card-top">
          <div>
            <h3 className="education__degree">B.S in Software Engineering</h3>
            <p className="education__university">PUCIT, Lahore</p>
            <p className="education__honors">Currently Pursuing · Started 2023</p>
          </div>
          <span className="education__year">2023 – Present</span>
        </div>
      </div>
    </div>
  );
};

export default Education;
