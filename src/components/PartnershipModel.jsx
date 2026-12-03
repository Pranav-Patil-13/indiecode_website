import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import './PartnershipModel.css';

const TRIAL_PLAN_STEPS = [
  {
    days: 'DAYS 1 – 5',
    title: 'Systems Audit & Quick-Win Selection',
    points: [
      '60-min audit of websites, spreadsheets, ERP/CRM, and WhatsApp flows.',
      'Domain, hosting & software spend check to spot hidden risks.',
      'Lock 1–2 practical fixes or automations to ship in Month 1.',
    ],
  },
  {
    days: 'DAYS 6 – 20',
    title: 'Live Quick Wins & Tool Sandbox',
    points: [
      'Build and deploy your quick-win fixes directly on live systems.',
      'Weekly progress walkthroughs with your core team.',
      'Configure a pilot workspace in IndieCode HRMS & CRM.',
    ],
  },
  {
    days: 'DAYS 21 – 28',
    title: 'Complexity Audit & 12-Month Roadmap',
    points: [
      'Deliver your complete Business Complexity Audit findings.',
      'Prioritized 12-month automation & engineering backlog.',
      'Audit-backed annual quotation with SaaS consolidation math.',
    ],
  },
  {
    days: 'DAYS 29 – 30',
    title: 'Your Decision (Zero Lock-In)',
    points: [
      'Continue with 100% of ₹10,000 credited toward Year 1.',
      'Or wrap up cleanly with zero long-term obligation.',
      'Keep every shipped fix, audit report & clean data exports.',
    ],
  },
];

const TRIAL_ITEMS = [
  'Full audit of your current tools, systems & operational bottlenecks',
  '1–2 high-impact quick fixes, integrations, or workflow automations shipped',
  '30-day evaluation access to IndieCode HRMS & IndieCode CRM',
  'Transparent Business Complexity Audit & 12-month roadmap',
  'Zero long-term obligation if you decide not to continue',
];

const COMPLEXITY_BANDS = [
  {
    id: 'low',
    label: 'Low Complexity',
    summary: 'Single-location businesses with a smaller team, clean core tools, and 1–2 standard integrations.',
  },
  {
    id: 'moderate',
    label: 'Moderate Complexity',
    summary: 'Growing multi-workflow teams connecting ERP, CRM, WhatsApp, and ongoing operational automations.',
  },
  {
    id: 'high',
    label: 'High Complexity',
    summary: 'Multi-branch organizations managing heavy integrations, AI pipelines, legacy debt, or high-load cloud ops.',
  },
];

const ANNUAL_ITEMS = [
  'Your embedded technology team across engineering, automation, AI & cloud',
  'Active Request Queue: unlimited backlog shipped sequentially without hourly billing',
  'Ongoing maintenance, bug fixes, security patching & uptime monitoring',
  'Partner access to IndieCode HRMS, CRM & upcoming in-house products',
  'Dedicated support under clear SLAs alongside periodic CTO strategy reviews',
];

export default function PartnershipModel({ onOpenContact }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });
  const [isPlanOpen, setIsPlanOpen] = useState(false);

  useEffect(() => {
    if (!isPlanOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsPlanOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPlanOpen]);

  const handleStartTrialFromModal = () => {
    setIsPlanOpen(false);
    onOpenContact('30-Day Technology Trial');
  };

  return (
    <section
      id="partnership"
      ref={sectionRef}
      className={`partnership-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Partnership Model"
    >
      <div className="partnership-container">
        <header className="partnership-header">
          <h2 className="partnership-title reveal-mask">
            How partnership works.
          </h2>
          <p className="partnership-subtitle reveal-init reveal-delay-1">
            We don&apos;t expect you to commit to an annual Remote Technology Partnership blindly. Experience how our team works on your real systems for 30 days first.
          </p>
        </header>

        <div className="partnership-u-shell reveal-init reveal-delay-1">
          {/* Phase 1: 30-Day Paid Trial (Left Wing) */}
          <article
            className="partnership-u-wing partnership-u-wing--left"
            aria-label="Phase 1: 30-Day Technology Trial"
          >
            <div className="partnership-card-top">
              <h3 className="partnership-card-title">Technology Trial - 30 Days</h3>
              <div className="partnership-price-row">
                <span className="partnership-price">₹10,000</span>
              </div>
              <p className="partnership-credit-note">
                100% adjusted into your annual fee if you move into the 12-month partnership.
              </p>
            </div>

            <ul className="partnership-list">
              {TRIAL_ITEMS.map((item) => (
                <li key={item} className="partnership-list-item">
                  <Check size={16} strokeWidth={2.2} className="partnership-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="partnership-plan-link"
              onClick={() => setIsPlanOpen(true)}
            >
              <span>See full 30-day audit plan</span>
              <ArrowUpRight size={14} />
            </button>
          </article>

          {/* Phase 2: 12-Month Technology Partnership (Right Wing) */}
          <article
            className="partnership-u-wing partnership-u-wing--right"
            aria-label="Phase 2: 12-Month Technology Partnership"
          >
            <div className="partnership-card-top">
              <h3 className="partnership-card-title">Technology Partnership - 12 Months</h3>
              <div className="partnership-price-row">
                <span className="partnership-price">Custom</span>
              </div>
              <p className="partnership-credit-note">
                Calculated from your 30-day audit scorecard—no hourly billing or guesswork.
              </p>
            </div>

            <ul className="partnership-list">
              {ANNUAL_ITEMS.map((item) => (
                <li key={item} className="partnership-list-item">
                  <Check size={16} strokeWidth={2.2} className="partnership-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Shared U-Base with Single Entry CTA */}
          <div className="partnership-u-base">
            <button
              type="button"
              className="partnership-btn partnership-btn--accent partnership-u-cta"
              onClick={() => onOpenContact('30-Day Technology Trial')}
            >
              <span>Start 30-Day Trial</span>
              <ArrowUpRight size={15} />
            </button>
            <p className="partnership-footnote partnership-u-footnote">
              Every partnership starts with the working 30-day evaluation sprint—not a standalone ₹10,000 website build. Full inclusion rules and third-party billing terms are detailed below.
            </p>
          </div>
        </div>

        {/* Clean Business Complexity Overview (Directly on Ivory Canvas) */}
        <div className="complexity-block reveal-init reveal-delay-2" aria-label="How the annual fee is calculated">
          <div className="complexity-block-header">
            <h3 className="complexity-block-title">
              How is the annual fee calculated?
            </h3>
            <p className="complexity-block-answer">
              Depending on your business complexity.
            </p>
          </div>

          <div className="complexity-bands-grid" role="list">
            {COMPLEXITY_BANDS.map((band) => (
              <div key={band.id} className="complexity-band-card" role="listitem">
                <h4 className="complexity-band-name">{band.label}</h4>
                <p className="complexity-band-summary">{band.summary}</p>
              </div>
            ))}
          </div>

          <p className="complexity-block-footnote">
            Your annual fee is derived fairly according to transparent point grades after your full 30-day tech audit—while every partner receives the exact same capabilities and support standard.
          </p>
        </div>
      </div>

      {isPlanOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="trial-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trial-plan-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsPlanOpen(false);
            }}
          >
            <div className="trial-modal-dialog">
              <div className="trial-modal-header">
                <div className="trial-modal-heading-wrap">
                  <h3 id="trial-plan-modal-title" className="trial-modal-title">
                    30-Day Audit &amp; Execution Plan
                  </h3>
                  <p className="trial-modal-subtitle">
                    What happens week by week during your ₹10,000 introductory sprint before any annual commitment.
                  </p>
                </div>
                <button
                  type="button"
                  className="trial-modal-close"
                  onClick={() => setIsPlanOpen(false)}
                  aria-label="Close 30-day audit plan"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="trial-modal-body">
                <ol className="trial-plan-steps">
                  {TRIAL_PLAN_STEPS.map((step) => (
                    <li key={step.days} className="trial-plan-step">
                      <span className="trial-step-days">{step.days}</span>
                      <h4 className="trial-step-title">{step.title}</h4>
                      <ul className="trial-step-points">
                        {step.points.map((pt) => (
                          <li key={pt} className="trial-step-point">
                            <Check size={14} strokeWidth={2.2} className="trial-step-check" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="trial-modal-footer">
                <span className="trial-modal-note">
                  100% of ₹10,000 credited toward Year 1 if you continue.
                </span>
                <button
                  type="button"
                  className="partnership-btn partnership-btn--accent trial-modal-cta"
                  onClick={handleStartTrialFromModal}
                >
                  <span>Start 30-Day Trial</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
