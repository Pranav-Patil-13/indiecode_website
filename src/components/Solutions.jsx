import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  LayoutDashboard,
  Workflow,
  Sparkles,
  Cloud,
  BarChart3,
  Plug,
  ShieldCheck,
  LifeBuoy,
  Compass
} from 'lucide-react';
import './Solutions.css';

const solutionsData = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    description: 'Custom web apps, internal portals, and scalable business platforms.',
    icon: LayoutDashboard
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    description: 'Automated workflows, approvals, and zero-manual-entry ops.',
    icon: Workflow
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    description: 'Practical AI copilots, document extraction, and smart routing.',
    icon: Sparkles
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure',
    description: 'Architecture setup, deployments, scaling, and cost control.',
    icon: Cloud
  },
  {
    id: 'data-reporting',
    title: 'Data & Reporting',
    description: 'Real-time executive dashboards, pipelines, and scheduled reports.',
    icon: BarChart3
  },
  {
    id: 'api-integrations',
    title: 'API & Integrations',
    description: 'Webhooks, ERP/CRM bridges, and cross-system data sync.',
    icon: Plug
  },
  {
    id: 'security-maintenance',
    title: 'Security & Maintenance',
    description: 'Uptime monitoring, backups, patching, and system reliability.',
    icon: ShieldCheck
  },
  {
    id: 'technical-support',
    title: 'Technical Support',
    description: 'Priority troubleshooting, updates, and ongoing team support.',
    icon: LifeBuoy
  },
  {
    id: 'technology-consulting',
    title: 'Technology Consulting',
    description: 'Architecture reviews, vendor decisions, and CTO-level roadmaps.',
    icon: Compass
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
