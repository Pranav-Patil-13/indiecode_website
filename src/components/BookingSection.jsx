import React, { useEffect, useRef } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './BookingSection.css';

export default function BookingSection() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });
  const embedRef = useRef(null);

  useEffect(() => {
    const container = embedRef.current;
    if (!container) return;

    container.innerHTML = '';

    (function (C, A, L) {
      const p = function (a, ar) {
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          const cal = C.Cal;
          const ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const script = d.createElement('script');
            script.src = A;
            script.async = true;
            d.head.appendChild(script);
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === 'string') {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ['initNamespace', namespace]);
            } else {
              p(cal, ar);
            }
            return;
          }
          p(cal, ar);
        };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');

    window.Cal('init', 'strategy-call', { origin: 'https://app.cal.com' });

    window.Cal.ns['strategy-call']('inline', {
      elementOrSelector: container,
      config: { layout: 'month_view', theme: 'light' },
      calLink: 'meetpranav/strategy-call',
    });

    window.Cal.ns['strategy-call']('ui', {
      theme: 'light',
      cssVarsPerTheme: {
        light: { 'cal-brand': '#1D4ED8' },
      },
      hideEventTypeDetails: false,
      layout: 'month_view',
    });

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <section
      id="book-call"
      ref={sectionRef}
      className={`booking-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Book a Strategy Call"
    >
      <div className="booking-container">
        <header className="booking-header">
          <h2 className="booking-title reveal-mask">
            Skip the queue. Book directly with our CTO.
          </h2>
          <p className="booking-subtitle reveal-init reveal-delay-1">
            Use this 30-minute call to discuss the ₹10,000 30-Day Trial and see how indiecode fits your business.
          </p>
        </header>

        <div className="booking-embed-wrap reveal-init reveal-delay-1">
          <div
            ref={embedRef}
            id="cal-inline-strategy-call"
            className="booking-cal-embed"
          />
        </div>
      </div>
    </section>
  );
}
