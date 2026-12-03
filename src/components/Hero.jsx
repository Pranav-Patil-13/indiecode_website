import React from 'react';
import './Hero.css';

export default function Hero({ onOpenContact }) {
  return (
    <section id="hero" className="hero-section" aria-label="Hero Section">
      {/* Viewport 1: Perfectly Centered Hero Content */}
      <div className="hero-viewport-screen">
        {/* 64px 3D Fluted Ivory Slat Background */}
        <div className="hero-bg" />

        <div className="hero-content-center">
          {/* Display Headline */}
          <h1 className="hero-title">
            <span className="hero-title-line">Your technology team.</span>
            <span className="hero-title-highlight">
              Without hiring one.
            </span>
          </h1>

          {/* Value Proposition Description */}
          <p className="hero-description">
            A remote technology partnership bringing together engineering, automation, AI, cloud infrastructure, and strategic technology leadership as your external technology department.
          </p>

          {/* Dual Action CTAs */}
          <div className="hero-cta-group">
            <button 
              type="button" 
              className="hero-btn-primary" 
              onClick={() => onOpenContact('Technical Assessment')}
              aria-label="Book a Tech Assessment"
            >
              <span>Book a Tech Assessment</span>
              <span className="hero-btn-arrow">→</span>
            </button>
            <a href="#solutions" className="hero-btn-secondary">
              Explore Capabilities
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
