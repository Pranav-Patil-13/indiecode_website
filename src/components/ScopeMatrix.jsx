import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './ScopeMatrix.css';

const SCOPE_ROWS = [
  {
    item: 'Existing website & app maintenance',
    detail: 'Routine updates, UI refinements, security patches, and speed improvements.',
    status: 'Included',
    tone: 'included',
  },
  {
    item: 'Bug fixes & technical troubleshooting',
    detail: 'Priority diagnosis and fixes across your active web tools and integrations.',
    status: 'Included',
    tone: 'included',
  },
  {
    item: 'API, ERP & CRM integrations',
    detail: 'Connecting payment gateways, webhooks, billing tools, and internal databases.',
    status: 'Included',
    tone: 'included',
  },
  {
    item: 'Business process & AI automation',
    detail: 'Automated workflows, document processing, alerts, and scheduled reporting.',
    status: 'Included',
    tone: 'included',
  },
  {
    item: 'Cloud, hosting & uptime management',
    detail: 'Server setup, CI/CD deployments, backups, SSL, and DNS administration.',
    status: 'Included',
    tone: 'included',
  },
  {
    item: 'Technical & CTO-level consultation',
    detail: 'Architecture reviews, build-vs-buy vendor decisions, and quarterly roadmaps.',
    status: 'Included',
    tone: 'included',
  },
  {
    item: 'Small internal tools & landing pages',
    detail: 'Custom operational utilities and campaign pages delivered via your active queue.',
    status: 'Included · Active Queue',
    tone: 'included',
  },
  {
    item: 'IndieCode Software Suite (HRMS, CRM & upcoming)',
    detail: 'Standard active workspace and seat allocations included per partnership tier.',
    status: 'Included · Tiered',
    tone: 'included',
  },
  {
    item: 'Complete custom ERP built from scratch',
    detail: 'Multi-department greenfield enterprise systems scoped with fixed milestones.',
    status: 'Separate Quotation',
    tone: 'quoted',
  },
  {
    item: 'Brand-new iOS & Android mobile applications',
    detail: 'Dedicated consumer or field-force mobile apps engineered end-to-end.',
    status: 'Separate Quotation',
    tone: 'quoted',
  },
  {
    item: 'Major platform builds & legacy migrations',
    detail: 'Large multi-month re-architectures or franchise-scale software rollouts.',
    status: 'Separate Quotation',
    tone: 'quoted',
  },
  {
    item: 'Daily social media content & posting',
    detail: 'Excluded from core tech retainers so engineering focus stays on your systems.',
    status: 'Optional Add-On',
    tone: 'muted',
  },
];

export default function ScopeMatrix() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });

  return (
    <section
      id="scope"
      ref={sectionRef}
      className={`scope-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Scope and Transparency Matrix"
    >
      <div className="scope-container">
        <header className="scope-header">
          <h2 className="scope-title reveal-mask">
            What is included—and what gets a separate quote.
          </h2>
          <p className="scope-subtitle reveal-init reveal-delay-1">
            Healthy partnerships start with clear boundaries and zero ambiguity. We publish what is covered under your annual agreement, how requests are queued, and what remains billed separately.
          </p>
        </header>

        <div className="scope-table-wrap reveal-init reveal-delay-1" role="region" aria-label="Partnership coverage table">
          <div className="scope-table-head" aria-hidden="true">
            <span>Requirement / Capability</span>
            <span>How It Works</span>
            <span className="scope-head-status">Treatment</span>
          </div>

          <ul className="scope-ledger">
            {SCOPE_ROWS.map((row, idx) => (
              <li
                key={row.item}
                className="scope-row"
                style={{ '--i': idx }}
              >
                <div className="scope-cell-item">{row.item}</div>
                <div className="scope-cell-detail">{row.detail}</div>
                <div className="scope-cell-status">
                  <span className={`scope-tag scope-tag--${row.tone}`}>
                    {row.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="scope-rules-grid reveal-init reveal-delay-2">
          <div className="scope-rule-card">
            <span className="scope-rule-label">01 · FAIR-USE CONCURRENCY</span>
            <h3 className="scope-rule-title">Active Request Queue (No Hourly Counting)</h3>
            <p className="scope-rule-desc">
              Instead of tracking developer hours, partners add unlimited requests to a shared backlog. Our team works through <strong>one active build or automation task at a time</strong> alongside ongoing maintenance and support—moving cleanly to the next priority as each ships.
            </p>
          </div>

          <div className="scope-rule-card">
            <span className="scope-rule-label">02 · INFRASTRUCTURE TRANSPARENCY</span>
            <h3 className="scope-rule-title">Third-Party Expenses Paid by Client</h3>
            <p className="scope-rule-desc">
              Cloud hosting bills (AWS, GCP, Vercel), domain renewals, paid SaaS licenses, premium external APIs, and ad budgets remain under your company billing directly at actuals—never hidden inside your partnership fee or marked up.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
