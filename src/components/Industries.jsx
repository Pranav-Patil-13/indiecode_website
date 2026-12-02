import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Industries.css';

const industriesData = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    description: 'Property platforms, broker portals, and client dashboards.'
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail & E-commerce',
    description: 'Custom storefronts, inventory sync, and order systems.'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Production tracking, dealer portals, and internal tools.'
  },
  {
    id: 'education',
    title: 'Education',
    description: 'Learning management, student portals, and exam platforms.'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Patient systems, scheduling, and telemedicine workflows.'
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    description: 'Client portals, project tracking, and workflow automation.'
  },
  {
    id: 'logistics-transportation',
    title: 'Logistics & Transport',
    description: 'Fleet tracking, shipment visibility, and driver apps.'
  },
  {
    id: 'finance',
    title: 'Finance',
    description: 'Fintech portals, reporting tools, and automated ops.'
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description: 'Booking engines, guest apps, and staff operations.'
  }
];

export default function Industries() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="industries"
      ref={sectionRef}
      className={`industries-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Industries Section"
    >
      <div className="industries-container">
        <header className="industries-header">
          <h2 className="industries-title reveal-mask">For every industry.</h2>
        </header>

        <div className="industries-directory" role="list">
          {industriesData.map((item, idx) => (
            <div
              key={item.id}
              className="industry-dir-item"
              style={{ '--i': idx }}
              role="listitem"
            >
              <h3 className="industry-dir-title">{item.title}</h3>
              <p className="industry-dir-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
