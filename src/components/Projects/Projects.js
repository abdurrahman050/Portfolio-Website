import React from 'react';
import projectsData from '../../data/projects';
import './Projects.css';

const allProjects = projectsData.map((p) => ({
  id: p.id,
  title: p.title,
  description: p.subtitle,
  tags: p.tags,
  category: p.category,
  image: p.image.replace('w=1200&h=600', 'w=600&h=400'),
}));

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="container">
        {/* Hero Header */}
        <div className="projects__hero">
          <div className="projects__hero-left">
            <h2 className="projects__title">Projects Gallery</h2>
            <p className="projects__subtitle">
              A curated selection of software solutions, ranging from cloud native
              infrastructure monitoring to high performance data visualization engines.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects__grid">
          {allProjects.map((project, index) => (
            <a href={`#/project/${project.id}`} className="project-card" key={index}>
              <div className="project-card__image">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="project-card__info">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags">
                  {project.tags.map((tag, i) => (
                    <span className="project-card__tag" key={i}>{tag}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
