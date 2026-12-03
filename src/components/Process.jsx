import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Process.css';

const processPhases = [
  {
    number: '01',
    title: 'Technology Assessment',
    summary: 'We audit your current tools, operational bottlenecks, and manual workflows before recommending a roadmap or partnership tier.',
    outcome: 'Written tech audit & priority roadmap'
  },
  {
    number: '02',
    title: 'First-Month Execution & Audit',
    summary: 'During your 30-day trial, we deliver 1–2 quick improvements, open sandbox access to our tools, and assess your business complexity fairly.',
    outcome: 'Live quick wins, complexity audit & roadmap'
  },
  {
    number: '03',
    title: 'Continuous Shipping & Automation',
    summary: 'Our engineers build, automate, and ship improvements in focused weekly sprints—giving your team live staging access every week.',
    outcome: 'Weekly releases & measurable ops impact'
  },
  {
    number: '04',
    title: 'Ongoing Operations & CTO Reviews',
    summary: 'We monitor uptime, handle priority technical support, and run periodic strategy reviews as your business scales—with full code and cloud ownership.',
    outcome: 'Proactive maintenance & 100% IP ownership'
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
