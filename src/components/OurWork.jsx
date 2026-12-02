import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import { workProjects } from '../data/workProjects';
import './OurWork.css';

export default function OurWork({ onNavigate }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });

  const handleOpenCaseStudy = (e, slug) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`/work/${slug}`);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`work-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Selected Work"
    >
      <div className="work-container">
        <header className="work-header">
          <h2 className="work-title reveal-mask">Selected work.</h2>
        </header>

        <div className="work-grid" role="list">
          {workProjects.map((project, idx) => (
            <a
              key={project.slug}
              href={`/work/${project.slug}`}
              className="work-card"
              style={{ '--i': idx }}
              onClick={(e) => handleOpenCaseStudy(e, project.slug)}
              role="listitem"
            >
              <div className={`work-thumb-wrap ${project.isPortrait ? 'is-portrait' : ''}`}>
                <img
                  src={project.cover}
                  alt={project.title}
                  className="work-thumb-img"
                  loading="lazy"
                />
                <span className="work-zoom-hint" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </div>

              <div className="work-card-meta">
                <div className="work-card-title-row">
                  <div className="work-card-title-group">
                    <h3 className="work-card-title">{project.title}</h3>
                    <span
                      className={`work-status-badge ${
                        project.status === 'Concept' ? 'is-concept' : 'is-shipped'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  {project.screenshots.length > 1 && (
                    <span className="work-screen-count">
                      {project.screenshots.length} screens
                    </span>
                  )}
                </div>

                <span className="work-card-category">{project.category}</span>
                <p className="work-card-context">{project.contextSummary}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
