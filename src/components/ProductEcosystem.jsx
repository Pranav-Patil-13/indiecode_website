import React from 'react';
import { ArrowUpRight, Users, Briefcase, GraduationCap, Blocks } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import './ProductEcosystem.css';

const ECOSYSTEM_PRODUCTS = [
  {
    id: 'hrms',
    status: 'INCLUDED',
    name: 'IndieCode HRMS',
    description:
      'Workforce management, attendance, leave workflows, and payroll-ready records configured around your company policies.',
    href: 'https://hrms.indiecode.in',
    icon: Users,
    isLive: true,
  },
  {
    id: 'crm',
    status: 'INCLUDED',
    name: 'IndieCode CRM',
    description:
      'Lead pipelines, follow-up tracking, and customer history structured around the way your sales team actually closes deals.',
    href: 'https://crm.indiecode.in',
    icon: Briefcase,
    isLive: true,
  },
  {
    id: 'lms',
    status: 'INCLUDED',
    name: 'IndieCode LMS',
    description:
      'Internal team onboarding, SOP training courses, and staff readiness tracking configured around your business.',
    href: null,
    icon: GraduationCap,
    isLive: true,
  },
  {
    id: 'future-suite',
    status: 'INCLUDED',
    name: 'Future Tools',
    description:
      'Every new internal SaaS product we ship—from lightweight ERP modules to ops utilities—is added to your active partnership.',
    href: null,
    icon: Blocks,
    isLive: false,
  },
];

export default function ProductEcosystem() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className={`ecosystem-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="IndieCode Product Ecosystem"
    >
      <div className="ecosystem-container">
        <header className="ecosystem-header">
          <h2 className="ecosystem-title reveal-mask">
            Included software suite.
          </h2>
          <p className="ecosystem-subtitle reveal-init reveal-delay-1">
            Active partners receive standard access to IndieCode&apos;s growing library of in-house business software without separate per-product subscription fees—often saving what you would otherwise spend on disconnected SaaS tools alone.
          </p>
        </header>

        <div className="ecosystem-grid" role="list">
          {ECOSYSTEM_PRODUCTS.map((product, idx) => {
            const Icon = product.icon;
            const CardTag = product.href ? 'a' : 'div';
            const linkProps = product.href
              ? {
                  href: product.href,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }
              : {};

            return (
              <CardTag
                key={product.id}
                {...linkProps}
                className={`ecosystem-card ${product.isLive ? 'is-live' : 'is-upcoming'} reveal-init`}
                style={{ '--i': idx }}
                role="listitem"
              >
                <div className="ecosystem-card-top">
                  <div className="ecosystem-icon-wrap" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <span
                    className={`ecosystem-status ${
                      product.isLive ? 'ecosystem-status--live' : 'ecosystem-status--upcoming'
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                <h3 className="ecosystem-card-title">
                  <span>{product.name}</span>
                  {product.href && (
                    <ArrowUpRight size={16} className="ecosystem-card-arrow" aria-hidden="true" />
                  )}
                </h3>

                <p className="ecosystem-card-desc">{product.description}</p>
              </CardTag>
            );
          })}
        </div>

        <div className="ecosystem-boundary-bar reveal-init reveal-delay-2">
          <p className="ecosystem-boundary-text">
            <strong>Fair-use partner terms:</strong> Standard active seats and cloud usage allowances scale transparently with your organization size. Expanded enterprise seat packs, high-volume storage, or custom module additions are scoped clearly.
          </p>
        </div>
      </div>
    </section>
  );
}
