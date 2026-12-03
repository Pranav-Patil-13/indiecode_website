import React, { useState, useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  FileText,
  Lock,
  BookOpen,
  X
} from 'lucide-react';
import './Footer.css';

const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How indiecode collects, protects, and manages confidential client & project data.',
    sections: [
      {
        heading: '1. Information We Collect',
        content: 'We collect information provided directly by clients and partners, including business contact details (name, email, phone), company specifications, and project scope details submitted through our contact forms or discovery sessions.'
      },
      {
        heading: '2. Use of Information',
        content: 'Information is utilized strictly to evaluate technical feasibility, prepare architectural proposals, fulfill contractual engineering obligations, and communicate sprint progress. We never sell, rent, or monetize your information.'
      },
      {
        heading: '3. Intellectual Property & Confidentiality',
        content: 'All discovery documents, proprietary source code, wireframes, and architectural schematics shared with indiecode are protected under strict mutual non-disclosure agreements (NDAs) and role-based access protocols.'
      },
      {
        heading: '4. Data Retention & Deletion Rights',
        content: 'Clients may request the full export or permanent deletion of their correspondence and staging assets from our systems at any time by contacting hello@indiecode.in.'
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Standard commercial terms governing Technology Partnerships and Statements of Work with indiecode.',
    sections: [
      {
        heading: '1. Engagement Model & Active Request Queue',
        content: 'Ongoing Remote Technology Partnerships (including 30-day introductory trials and 12-month retainers) operate remotely across software, automation, and cloud systems via a prioritized active request queue—one active build or automation task at a time—alongside ongoing maintenance and support. Physical office IT, laptop, printer, and Wi-Fi repair, as well as major standalone builds (custom ERPs, mobile apps), are excluded from standard coverage.'
      },
      {
        heading: '2. Product Ecosystem & Third-Party Expenses',
        content: 'Active partners receive standard access to eligible IndieCode products (HRMS, CRM, and upcoming tools) subject to tier seat and usage caps. Cloud hosting, domains, external APIs, and third-party SaaS subscriptions are billed directly to the client.'
      },
      {
        heading: '3. Intellectual Property Ownership',
        content: 'Upon full settlement of agreed fees, all custom source code, integrations, and bespoke assets created expressly for the client are assigned 100% to the client, while IndieCode retains ownership of its proprietary SaaS products and reusable frameworks.'
      },
      {
        heading: '4. Governing Law & Jurisdiction',
        content: 'These terms are governed by and construed in accordance with the laws of India, subject to the jurisdiction of the competent courts in Nashik, Maharashtra.'
      }
    ]
  },
  security: {
    title: 'Security & Trust',
    subtitle: 'Our technical, architectural, and organizational commitments to enterprise security.',
    sections: [
      {
        heading: '1. Secure Engineering Lifecycle',
        content: 'We design software aligned with OWASP Top 10 guidelines. Every production release undergoes automated linting, vulnerability scanning (SAST), and mandatory peer code reviews.'
      },
      {
        heading: '2. Environment & Credential Isolation',
        content: 'Production infrastructure and staging environments are strictly decoupled. API keys, database credentials, and secrets are managed via encrypted secret vaults with zero hardcoding in source control.'
      },
      {
        heading: '3. Infrastructure Resilience',
        content: 'We employ automated CI/CD deployment pipelines, zero-downtime rolling updates, cloud database replication, and encrypted daily snapshots across cloud infrastructure.'
      },
      {
        heading: '4. Team Vetting & Bilateral NDAs',
        content: 'All indiecode engineers and designers undergo background verification and sign legally binding bilateral confidentiality agreements before touching client repositories.'
      }
    ]
  }
};

export default function Footer({ onNavigate }) {
  const [footerRef, isRevealed] = useScrollReveal({ threshold: 0.08 });
  const [legalDoc, setLegalDoc] = useState(null);

  useEffect(() => {
    if (!legalDoc) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLegalDoc(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [legalDoc]);

  return (
    <footer
      ref={footerRef}
      className={`site-footer ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Footer"
    >
      <div className="footer-container">
        <div className="footer-top-grid">
          {/* Left: About Statement, Leadership & Socials */}
          <div className="footer-brand-col">
            <h2 className="footer-headline reveal-mask">
              Your external technology department —
              <span className="footer-headline-sub"> built for reliability, automation, and long-term scale.</span>
            </h2>

            <div className="footer-founders-row reveal-init reveal-delay-1" aria-label="indiecode leadership">
              <div className="footer-founder-chip">
                <div className="footer-founder-avatar-wrap">
                  <img
                    src="/assets/founder.png"
                    alt="Pranav Patil - Founder &amp; CTO"
                    className="footer-founder-avatar"
                    loading="lazy"
                  />
                </div>
                <div className="footer-founder-meta">
                  <span className="footer-founder-name">Pranav Patil</span>
                  <span className="footer-founder-role">Founder &amp; CTO</span>
                </div>
              </div>

              <div className="footer-founder-chip">
                <div className="footer-founder-avatar-wrap">
                  <img
                    src="/assets/co-founder.png"
                    alt="Rohan Baviskar - Founding Director"
                    className="footer-founder-avatar"
                    loading="lazy"
                  />
                </div>
                <div className="footer-founder-meta">
                  <span className="footer-founder-name">Rohan Baviskar</span>
                  <span className="footer-founder-role">Founding Director</span>
                </div>
              </div>

              <div className="footer-team-pill" aria-label="35+ team members" title="35+ specialists & engineers">
                <span className="footer-team-pill-count">+35</span>
              </div>
            </div>

            <div className="footer-socials reveal-init reveal-delay-2" aria-label="indiecode social links">
              <a
                href="https://x.com/hello_indiecode"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="indiecode on X"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              <a
                href="https://www.instagram.com/indiecode.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="indiecode on Instagram"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61574703957734"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="indiecode on Facebook"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/indiecode-software-solutions-1854143bb/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="indiecode on LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Resources, Legal & Contact Columns */}
          <div className="footer-links-grid reveal-init reveal-delay-2">
            <div className="footer-col">
              <h3 className="footer-col-title">Resources &amp; Legal</h3>
              <button
                type="button"
                onClick={() => (onNavigate ? onNavigate('/blog') : window.location.assign('/blog'))}
                className="footer-link-item"
              >
                <BookOpen size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">Blog &amp; Insights</span>
                  <span className="footer-link-desc">Tech &amp; strategy</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => (onNavigate ? onNavigate('/privacy') : window.location.assign('/privacy'))}
                className="footer-link-item"
              >
                <ShieldCheck size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">Privacy Policy</span>
                  <span className="footer-link-desc">Data &amp; privacy</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => (onNavigate ? onNavigate('/terms') : window.location.assign('/terms'))}
                className="footer-link-item"
              >
                <FileText size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">Terms &amp; Conditions</span>
                  <span className="footer-link-desc">Client agreements</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLegalDoc('security')}
                className="footer-link-item"
              >
                <Lock size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">Security &amp; Trust</span>
                  <span className="footer-link-desc">Enterprise standards</span>
                </div>
              </button>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-title">Direct Contact</h3>
              <a href="mailto:hello@indiecode.in" className="footer-link-item">
                <Mail size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">hello@indiecode.in</span>
                  <span className="footer-link-desc">Drop us an email</span>
                </div>
              </a>

              <a href="tel:+919156367501" className="footer-link-item">
                <Phone size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">+91 91563 67501</span>
                  <span className="footer-link-desc">Give us a call</span>
                </div>
              </a>

              <div className="footer-link-item is-static">
                <MapPin size={15} className="footer-link-icon" />
                <div>
                  <span className="footer-link-label">Nashik, India</span>
                  <span className="footer-link-desc">Our base</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom-bar reveal-init reveal-delay-3">
          <p className="footer-copyright">© 2026 indiecode. All rights reserved.</p>
          <span className="footer-entity">indiecode Software Solutions</span>
        </div>
      </div>

      {/* Legal & Compliance Modal Drawer */}
      {legalDoc && (
        <div
          className="legal-modal-backdrop"
          onClick={() => setLegalDoc(null)}
          role="presentation"
        >
          <div
            className="legal-modal-container"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="legal-modal-header">
              <div className="legal-modal-tabs">
                <button
                  type="button"
                  className={`legal-tab-btn ${legalDoc === 'privacy' ? 'is-active' : ''}`}
                  onClick={() => {
                    setLegalDoc(null);
                    if (onNavigate) onNavigate('/privacy');
                  }}
                >
                  <ShieldCheck size={14} />
                  <span>Privacy Policy</span>
                </button>
                <button
                  type="button"
                  className={`legal-tab-btn ${legalDoc === 'terms' ? 'is-active' : ''}`}
                  onClick={() => {
                    setLegalDoc(null);
                    if (onNavigate) onNavigate('/terms');
                  }}
                >
                  <FileText size={14} />
                  <span>Terms &amp; Conditions</span>
                </button>
                <button
                  type="button"
                  className={`legal-tab-btn ${legalDoc === 'security' ? 'is-active' : ''}`}
                  onClick={() => setLegalDoc('security')}
                >
                  <Lock size={14} />
                  <span>Security &amp; Trust</span>
                </button>
              </div>

              <button
                type="button"
                className="legal-modal-close"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="legal-modal-body">
              <div className="legal-modal-intro">
                <span className="legal-tag">Legal &amp; Compliance</span>
                <h3 id="legal-modal-title" className="legal-title">{LEGAL_DOCS[legalDoc]?.title}</h3>
                <p className="legal-subtitle">{LEGAL_DOCS[legalDoc]?.subtitle}</p>
              </div>

              <div className="legal-modal-content">
                {LEGAL_DOCS[legalDoc]?.sections.map((sec, idx) => (
                  <div key={idx} className="legal-section-block">
                    <h4 className="legal-section-heading">{sec.heading}</h4>
                    <p className="legal-section-text">{sec.content}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="legal-modal-footer">
              <span className="legal-footer-note">Effective 2026 • indiecode Software Solutions</span>
              <button
                type="button"
                className="legal-footer-close-btn"
                onClick={() => setLegalDoc(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
