import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import './PartnerFAQ.css';

const FAQ_ITEMS = [
  {
    q: 'What happens if we decide not to continue after the ₹10,000 30-day trial?',
    a: 'There is zero long-term lock-in. Any fixes, automations, or roadmap documentation completed during the 30 days remain yours, and if you tested IndieCode HRMS or CRM we assist with exporting your data cleanly. If you do continue into a 12-month partnership, the ₹10,000 trial fee is adjusted directly into Year 1.',
  },
  {
    q: 'How fast do tasks move in the Active Request Queue?',
    a: 'You can add as many priorities to your shared backlog as you want. We execute one active build or automation task at a time—typically shipping smaller tools, integrations, or automations within a few days to a week—while bug fixes and critical support stay responsive under agreed SLAs.',
  },
  {
    q: 'How many users are included in IndieCode HRMS and CRM?',
    a: 'Every annual partnership includes a standard active seat and cloud storage allocation sized cleanly to your organization without separate SaaS subscription fees. Larger multi-branch teams or bespoke ERP/SaaS module customizations are scoped transparently in your proposal.',
  },
  {
    q: 'How is the 12-month partnership priced after the trial?',
    a: 'Every partner receives the exact same full services, support standard, and IndieCode software suite. To price fairly without random quotes or hourly billing, your annual fee is derived through transparent point grades after your full 30-day tech audit—so a smaller 15-person operation pays proportionally less than a 100-person multi-branch enterprise.',
  },
  {
    q: 'Why are hosting, domains, and third-party SaaS bills separate?',
    a: 'Keeping cloud accounts (AWS, GCP, Vercel), domain registrations, and paid external APIs directly in your company name protects both sides: you keep 100% ownership and billing control from Day 1, and you pay actual provider rates with zero hidden agency markups.',
  },
];

export default function PartnerFAQ({ onOpenContact }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });
  const [openIdx, setOpenIdx] = useState(0);

  const toggleItem = (idx) => {
    setOpenIdx((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className={`faq-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="faq-container">
        <div className="faq-layout">
          <header className="faq-header">
            <h2 className="faq-title reveal-mask">
              Everything business owners ask before starting.
            </h2>
            <p className="faq-subtitle reveal-init reveal-delay-1">
              Still weighing whether an external technology department fits your business? Start with a 30-day evaluation or book a quick call with our CTO.
            </p>
            <button
              type="button"
              className="faq-cta-link reveal-init reveal-delay-2"
              onClick={() => onOpenContact('30-Day Technology Trial')}
            >
              <span>Inquire about the 30-Day Trial</span>
              <ArrowUpRight size={15} />
            </button>
          </header>

          <div className="faq-list reveal-init reveal-delay-1" role="list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-btn-${idx}`}
                  >
                    <span className="faq-question">{item.q}</span>
                    <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
                  </button>
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                    className="faq-panel"
                    hidden={!isOpen}
                  >
                    <p className="faq-answer">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
