import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import { workProjects } from '../data/workProjects';
import './OurWork.css';

const rowOne = workProjects.slice(0, 5);
const rowTwo = workProjects.slice(5, 10);

export default function OurWork({ onNavigate }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });

  const handleOpenCaseStudy = (e, slug) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`/work/${slug}`);
    }
  };

  const renderRow = (projects, direction) => {
    const items = [...projects, ...projects];
    return (
      <div className="work-marquee-viewport">
        <div
          className={`work-marquee-track work-marquee-track--${direction}`}
          role="list"
        >
          {items.map((project, idx) => {
            const isClone = idx >= projects.length;
            return (
              <a
                key={`${project.slug}-${idx}`}
                href={`/work/${project.slug}`}
                className="work-card"
                onClick={(e) => handleOpenCaseStudy(e, project.slug)}
                role={isClone ? undefined : 'listitem'}
                aria-hidden={isClone || undefined}
                tabIndex={isClone ? -1 : undefined}
              >
                <div className={`work-thumb-wrap ${project.isPortrait ? 'is-portrait' : ''}`}>
                  <img
                    src={project.cover}
                    alt={isClone ? '' : project.title}
                    className="work-thumb-img"
                    loading="lazy"
                  />
                  <span className="work-zoom-hint" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>

                <div className="work-card-meta">
                  <h3 className="work-card-title">{project.title}</h3>
                  <span className="work-card-category">{project.category}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );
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

        <div className="work-marquee-stack reveal-init reveal-delay-1">
          {renderRow(rowOne, 'left')}
          {renderRow(rowTwo, 'right')}
        </div>
      </div>
    </section>
  );
}
