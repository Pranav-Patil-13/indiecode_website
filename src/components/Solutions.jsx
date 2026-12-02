import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Workflow,
  Layers,
  ShieldCheck,
  Plug,
  Smartphone,
  BarChart3
} from 'lucide-react';
import './Solutions.css';

const solutionsData = [
  {
    id: 'internal-platforms',
    title: 'Internal Platforms',
    description: 'Operational dashboards, ERP tools, and company portals.',
    icon: LayoutDashboard
  },
  {
    id: 'hr-workforce',
    title: 'HR & Workforce',
    description: 'Payroll pipelines, attendance sync, and self-service portals.',
    icon: Users
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    description: 'Storefronts, checkout engines, and inventory sync.',
    icon: ShoppingBag
  },
  {
    id: 'automation',
    title: 'Automation',
    description: 'Task pipelines, document processing, and triggers.',
    icon: Workflow
  },
  {
    id: 'saas',
    title: 'SaaS Platforms',
    description: 'Multitenant apps, billing, and scalable MVPs.',
    icon: Layers
  },
  {
    id: 'client-portals',
    title: 'Client Portals',
    description: 'Branded workspaces, ticket tracking, and signoffs.',
    icon: ShieldCheck
  },
  {
    id: 'api-integrations',
    title: 'API Integrations',
    description: 'Webhooks, ERP/CRM bridges, and data sync.',
    icon: Plug
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'Cross-platform iOS and Android applications.',
    icon: Smartphone
  },
  {
    id: 'data-reporting',
    title: 'Data & Reporting',
    description: 'Real-time metrics, scheduled reports, and dashboards.',
    icon: BarChart3
  }
];

export default function Solutions() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className={`solutions-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Solutions Section"
    >
      <div className="solutions-container">
        <header className="solutions-header">
          <h2 className="solutions-title reveal-mask">What we can help with.</h2>
        </header>

        <div className="solutions-grid" role="list">
          {solutionsData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="solution-grid-item"
                style={{ '--i': idx }}
                role="listitem"
              >
                <div className="solution-grid-icon" aria-hidden="true">
                  <Icon size={36} strokeWidth={1.4} />
                </div>
                <h3 className="solution-grid-title">{item.title}</h3>
                <p className="solution-grid-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
