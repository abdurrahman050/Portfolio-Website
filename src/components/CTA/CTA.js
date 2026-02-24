import React, { useEffect, useState } from 'react';
import './CTA.css';

const CTA = () => {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const pkt = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
      const h = pkt.getHours();
      const minutes = String(pkt.getMinutes()).padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      const hours12 = String(h % 12 || 12).padStart(2, '0');
      setLocalTime(`${hours12}:${minutes} ${ampm} PKT`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__centered">
          <div className="contact__badge">
            <span className="contact__badge-dot"></span>
            <span className="contact__badge-text">AVAILABLE FOR PROJECTS</span>
          </div>

          <h2 className="contact__title">
            Get in <span className="contact__title-accent">Touch</span>
          </h2>

          <p className="contact__desc">
            Have a project in mind or just want to say hi? I'm
            always open to discussing new opportunities and
            creative ideas.
          </p>

          <a
            href="mailto:abdurrahmanmunir5149@gmail.com"
            className="contact__mailto-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 4l-10 8L2 4" />
            </svg>
            Send Me an Email
          </a>

          <p className="contact__email-hint">abdurrahmanmunir5149@gmail.com</p>
        </div>

        {/* Bottom Info Bar */}
        <div className="contact__info-bar">
          <span className="contact__info-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            BASED IN LAHORE, PAKISTAN
          </span>
          <span className="contact__info-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            LOCAL TIME: {localTime}
          </span>
        </div>
      </div>
    </section>
  );
};

export default CTA;
