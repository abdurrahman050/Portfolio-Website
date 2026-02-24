import React from 'react';
import './Skills.css';

const skillGroups = [
  {
    category: 'FRONTEND',
    icon: '■',
    skills: ['React / Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'BACKEND',
    icon: '⊞',
    skills: ['Node.js', 'FastAPI', 'Django'],
  },
  {
    category: 'DATABASES',
    icon: '⊙',
    skills: ['PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    category: 'TOOLS & DEVOPS',
    icon: '☁',
    skills: ['Docker', 'AWS', 'Git', 'GitHub Actions'],
  },
];

const Skills = () => {
  return (
    <div className="skills">
      <div className="skills__header">
        <span className="skills__header-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </span>
        <h2 className="skills__title">Skills & Tech Stack</h2>
      </div>

      <div className="skills__groups">
        {skillGroups.map((group, idx) => (
          <div className="skills__group" key={idx}>
            <div className="skills__category">
              <span className="skills__category-icon">{group.icon}</span>
              <span className="skills__category-label">{group.category}</span>
            </div>
            <div className="skills__tags">
              {group.skills.map((skill, i) => (
                <span className="skills__tag" key={i}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
