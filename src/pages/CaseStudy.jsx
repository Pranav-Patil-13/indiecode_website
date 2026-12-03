import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowUpRight, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { workProjects } from '../data/workProjects';
import './CaseStudy.css';

export default function CaseStudy({ slug, onOpenContact, onNavigate }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const projectIndex = workProjects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? workProjects[projectIndex] : workProjects[0];
  const prevProject = workProjects[(projectIndex - 1 + workProjects.length) % workProjects.length];
  const nextProject = workProjects[(projectIndex + 1) % workProjects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % project.screenshots.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIdx, project.screenshots.length]);

  const handleBackToWork = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/');
      setTimeout(() => {
        const el = document.getElementById('work');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.location.assign('/#work');
    }
  };

  const activeSlide = lightboxIdx !== null ? project.screenshots[lightboxIdx] : null;

  return (
    <div className="case-study-page">
      <Header onNavigate={onNavigate} />

      <main className="case-study-main">
        <div className="case-study-container">
          {/* Back Link */}
          <a href="/#work" className="case-back-link" onClick={handleBackToWork}>
            <ArrowLeft size={16} />
            <span>Back to Selected Work</span>
          </a>

          {/* Header */}
          <header className="case-header">
            <div className="case-meta-row">
              <span
                className={`case-status-badge ${
                  project.status === 'Concept' ? 'is-concept' : 'is-shipped'
                }`}
              >
                {project.status}
              </span>
              <span className="case-category">{project.category}</span>
            </div>

            <h1 className="case-title">{project.title}</h1>
            <p className="case-summary">{project.contextSummary}</p>
          </header>

          {/* Primary Cover Screenshot */}
          <div className="case-hero-shot">
            <button
              type="button"
              className={`case-shot-btn ${project.isPortrait ? 'is-portrait' : ''}`}
              onClick={() => setLightboxIdx(0)}
              aria-label={`Inspect ${project.title} screenshot`}
            >
              <img
                src={project.screenshots[0].src}
                alt={project.screenshots[0].title}
                className="case-shot-img"
              />
              <span className="case-shot-zoom" aria-hidden="true">
                <Maximize2 size={15} />
              </span>
            </button>
          </div>

          {/* Problem & Solution */}
          <section className="case-narrative-grid" aria-label="Project Context">
            <div className="case-narrative-block">
              <h2 className="case-section-heading">The Problem</h2>
              <p className="case-section-text">{project.problem}</p>
            </div>

            <div className="case-narrative-block">
              <h2 className="case-section-heading">What We Built</h2>
              <p className="case-section-text">{project.solution}</p>
            </div>
          </section>

          {/* Features & Challenges */}
          <section className="case-details-grid" aria-label="Features and Challenges">
            <div className="case-detail-col">
              <h2 className="case-section-heading">Key Features</h2>
              <ul className="case-list">
                {project.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="case-detail-col">
              <h2 className="case-section-heading">Challenges Solved</h2>
              <ul className="case-list">
                {project.challenges.map((ch, idx) => (
                  <li key={idx}>{ch}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Technologies */}
          <section className="case-tech-section" aria-label="Technologies Used">
            <h2 className="case-section-heading">Technologies</h2>
            <div className="case-tech-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="case-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Additional Screenshots Gallery (when > 1 screenshot) */}
          {project.screenshots.length > 1 && (
            <section className="case-gallery-section" aria-label="Project Screenshots">
              <h2 className="case-section-heading">Screens &amp; Interfaces</h2>
              <div className="case-gallery-grid">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.title}
                    type="button"
                    className="case-gallery-item"
                    onClick={() => setLightboxIdx(idx)}
                  >
                    <div className={`case-gallery-frame ${project.isPortrait ? 'is-portrait' : ''}`}>
                      <img src={shot.src} alt={shot.title} loading="lazy" />
                      <span className="case-shot-zoom" aria-hidden="true">
                        <Maximize2 size={14} />
                      </span>
                    </div>
                    <div className="case-gallery-meta">
                      <span className="case-gallery-title">{shot.title}</span>
                      <span className="case-gallery-caption">{shot.caption}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Bottom CTA & Project Switcher */}
          <div className="case-bottom-bar">
            <div className="case-switcher">
              <button
                type="button"
                className="case-switch-btn"
                onClick={() => onNavigate && onNavigate(`/work/${prevProject.slug}`)}
              >
                <span className="case-switch-dir">← Previous</span>
                <span className="case-switch-name">{prevProject.title}</span>
              </button>

              <button
                type="button"
                className="case-switch-btn is-next"
                onClick={() => onNavigate && onNavigate(`/work/${nextProject.slug}`)}
              >
                <span className="case-switch-dir">Next →</span>
                <span className="case-switch-name">{nextProject.title}</span>
              </button>
            </div>

            <div className="case-cta-banner">
              <div>
                <h2 className="case-cta-title">Need a dedicated technology partner for your team?</h2>
                <p className="case-cta-desc">
                  Book a technical assessment and we&apos;ll map out a clear roadmap for your business.
                </p>
              </div>
              <button
                type="button"
                className="case-cta-btn"
                onClick={onOpenContact}
              >
                <span>Book a Tech Assessment</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />

      {/* Full-Resolution Lightbox */}
      {activeSlide &&
        createPortal(
          <div
            className="work-lightbox-backdrop"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title}
          >
            <div className="work-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="work-lightbox-bar">
                <div>
                  <h3 className="work-lightbox-title">{activeSlide.title}</h3>
                  <p className="work-lightbox-caption">{activeSlide.caption}</p>
                </div>
                <div className="work-lightbox-controls">
                  {project.screenshots.length > 1 && (
                    <>
                      <span className="work-lightbox-counter">
                        {lightboxIdx + 1} / {project.screenshots.length}
                      </span>
                      <button
                        type="button"
                        className="work-lightbox-btn"
                        onClick={() =>
                          setLightboxIdx(
                            (lightboxIdx - 1 + project.screenshots.length) % project.screenshots.length
                          )
                        }
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="work-lightbox-btn"
                        onClick={() =>
                          setLightboxIdx((lightboxIdx + 1) % project.screenshots.length)
                        }
                        aria-label="Next screenshot"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="work-lightbox-btn"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="Close preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="work-lightbox-stage">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.title}
                  className="work-lightbox-img"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
