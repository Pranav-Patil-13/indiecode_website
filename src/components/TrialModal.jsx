import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowUpRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import './TrialModal.css';

export function TrialModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '30-Day Technology Trial (₹10,000)',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setErrorMessage('Please fill in your name, email, phone number, and a brief note.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send request. Please try again.');
      }

      setSubmitStatus('success');
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        projectType: '30-Day Technology Trial (₹10,000)',
        message: '',
      });
    } catch (err) {
      console.error('Trial modal submission error:', err);
      setSubmitStatus('error');
      setErrorMessage(err.message || 'Unable to send request right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="trial-form-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-form-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="trial-form-dialog">
        <div className="trial-form-header">
          <h3 id="trial-form-modal-title" className="trial-form-title">
            Start Your 30-Day Trial
          </h3>
          <button
            type="button"
            className="trial-form-close"
            onClick={onClose}
            aria-label="Close trial form"
          >
            <X size={18} />
          </button>
        </div>

        <div className="trial-form-body">
          {submitStatus === 'success' ? (
            <div className="trial-form-success" role="status">
              <CheckCircle2 size={40} className="trial-form-success-icon" />
              <h4>Trial request received</h4>
              <p>
                Thank you for reaching out. Our CTO team will review your note and get back to you within 24 hours with next steps.
              </p>
              <button
                type="button"
                className="trial-form-done-btn"
                onClick={() => {
                  setSubmitStatus('idle');
                  onClose();
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="trial-form" noValidate>
              <div className="trial-form-row">
                <div className="trial-form-field">
                  <label htmlFor="trial-name">Your Name *</label>
                  <input
                    id="trial-name"
                    type="text"
                    name="name"
                    placeholder="Pranav Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="trial-form-field">
                  <label htmlFor="trial-company">Company Name</label>
                  <input
                    id="trial-company"
                    type="text"
                    name="company"
                    placeholder="Acme Industries"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="trial-form-row">
                <div className="trial-form-field">
                  <label htmlFor="trial-email">Work Email *</label>
                  <input
                    id="trial-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="trial-form-field">
                  <label htmlFor="trial-phone">Phone / WhatsApp *</label>
                  <input
                    id="trial-phone"
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="trial-form-field">
                <label htmlFor="trial-message">Current systems &amp; what you want tackled first *</label>
                <textarea
                  id="trial-message"
                  name="message"
                  placeholder="Share your team size, existing tools (website, ERP, CRM, spreadsheets), and where tech is slowing you down..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {submitStatus === 'error' && (
                <div className="trial-form-error" role="alert">
                  <AlertCircle size={15} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="trial-form-submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Sending Request...' : 'Request 30-Day Trial'}</span>
                {isSubmitting ? (
                  <Loader2 size={15} className="trial-form-spinner" />
                ) : (
                  <ArrowUpRight size={15} />
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function FloatingTrialCta({ onOpenTrial }) {
  const [isVisible, setIsVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(24);

  useEffect(() => {
    let rafId = null;

    const updatePosition = () => {
      const ecoEl = document.getElementById('ecosystem');
      const footerEl = document.querySelector('.site-footer');
      const baseGap = window.innerWidth <= 640 ? 16 : 24;

      if (ecoEl) {
        const ecoRect = ecoEl.getBoundingClientRect();
        setIsVisible(ecoRect.top <= window.innerHeight * 0.75);
      } else {
        setIsVisible(false);
      }

      if (footerEl) {
        const footerRect = footerEl.getBoundingClientRect();
        if (footerRect.top < window.innerHeight) {
          setBottomOffset(Math.max(baseGap, window.innerHeight - footerRect.top + baseGap));
        } else {
          setBottomOffset(baseGap);
        }
      } else {
        setBottomOffset(baseGap);
      }
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updatePosition();
      });
    };

    updatePosition();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <button
      type="button"
      className={`floating-trial-cta ${isVisible ? 'is-visible' : ''}`}
      style={{ bottom: `${bottomOffset}px` }}
      onClick={onOpenTrial}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      <span>Start 30-Day Trial</span>
      <ArrowUpRight size={15} />
    </button>
  );
}
