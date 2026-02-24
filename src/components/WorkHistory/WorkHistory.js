import React from 'react';
import './WorkHistory.css';

const workData = [
  {
    title: 'Co-Founder',
    company: 'Famtrix Solutions',
    type: 'Full-time',
    period: '2024 — Present',
    isCurrent: true,
    description:
      'Co-founded Famtrix Solutions, a software agency helping startups build and scale SaaS products. We deliver complete software solutions and services tailored for early stage and growth stage companies.',
    achievements: [],
  },
  {
    title: 'Freelance Software Developer',
    company: 'Self-employed',
    type: 'Remote',
    period: '2023 — Present',
    isCurrent: true,
    description:
      'Providing freelance software development services to clients worldwide, building web applications, APIs and custom digital solutions. Achieved Level One Seller status on Fiverr.',
    achievements: [],
  },
];

const WorkHistory = () => {
  return (
    <div className="work-history">
      <div className="work-history__header">
        <span className="work-history__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
          </svg>
        </span>
        <h2 className="work-history__title">Work History</h2>
      </div>

      <div className="work-history__timeline">
        {workData.map((job, index) => (
          <div className="work-history__item" key={index}>
            <div className="work-history__dot-col">
              <div className={`work-history__dot ${job.isCurrent ? 'work-history__dot--active' : ''}`}></div>
              {index < workData.length - 1 && <div className="work-history__line"></div>}
            </div>

            <div className="work-history__content">
              <div className="work-history__top-row">
                <h3 className="work-history__role">{job.title}</h3>
                <span className={`work-history__period ${job.isCurrent ? 'work-history__period--active' : ''}`}>
                  {job.period}
                </span>
              </div>
              <p className="work-history__company">
                {job.company} &bull; {job.type}
              </p>
              <p className="work-history__desc">{job.description}</p>

              {job.achievements.length > 0 && (
                <ul className="work-history__achievements">
                  {job.achievements.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkHistory;
