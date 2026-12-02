import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Process.css';

const processPhases = [
  {
    number: '01',
    title: 'Discovery & Scoping',
    summary: 'We align on your business goals, operational bottlenecks, and launch priorities before writing a single line of code.',
    outcome: 'Written scope & fixed milestone plan'
  },
  {
    number: '02',
    title: 'Architecture & Design',
    summary: 'Every screen, user flow, and system boundary is mapped into clickable prototypes so nothing is left to guesswork.',
    outcome: 'Approved UI spec & system blueprint'
  },
  {
    number: '03',
    title: 'Iterative Engineering',
    summary: 'Our engineers build in focused weekly sprints, sharing live staging links every week for direct hands-on review.',
    outcome: 'Weekly working builds & direct feedback'
  },
  {
    number: '04',
    title: 'Verification & Handover',
    summary: 'Your team tests every workflow in staging before a smooth production launch, with full code and cloud ownership transferred.',
    outcome: 'Production launch, docs & 100% IP ownership'
  }
];

export default function Process() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="process"
      ref={sectionRef}
      className={`process-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="How we work"
    >
      <div className="process-container">
        <header className="process-intro">
          <h2 className="process-heading reveal-mask">How we work.</h2>
        </header>

        <ol className="process-ledger">
          {processPhases.map((phase, idx) => (
            <li
              key={phase.number}
              className="process-row"
              style={{ '--i': idx }}
            >
              <div className="process-row-lead">
                <span className="process-row-number">{phase.number}</span>
                <h3 className="process-row-title">{phase.title}</h3>
              </div>

              <div className="process-row-detail">
                <p className="process-row-summary">{phase.summary}</p>
                <p className="process-row-outcome">
                  <span className="process-outcome-label">Outcome:</span> {phase.outcome}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
