import React from 'react';
import './CTACard.css';

const CTACard = () => {
  return (
    <div className="cta-card">
      <h3 className="cta-card__title">Looking for a collaborator?</h3>
      <p className="cta-card__desc">
        I'm currently open to new opportunities and interesting projects.
      </p>
      <a href="mailto:hello@example.com" className="cta-card__btn">
        Get In Touch
      </a>
    </div>
  );
};

export default CTACard;
