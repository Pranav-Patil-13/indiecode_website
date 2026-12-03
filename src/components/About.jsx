import React, { useState, useRef, useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  ArrowUpRight,
  ChevronDown,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import './About.css';

const PROJECT_TYPES = [
  { value: '30-Day Technology Trial', label: '30-Day Technology Trial (₹10,000)' },
  { value: 'Technology Partnership', label: 'Ongoing Technology Partnership (12 Months)' },
  { value: 'Technical Assessment', label: 'Technical Assessment & Roadmap' },
  { value: 'Software & Internal Platforms', label: 'Custom Software & Internal Platforms' },
  { value: 'Business Automation & AI', label: 'Business Automation & AI Integration' },
  { value: 'Cloud, Support & Consulting', label: 'Cloud, Security & Technical Support' },
];

export default function About({ inquiryIntent }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const typeDropdownRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (inquiryIntent?.type) {
      setFormData((prev) => ({ ...prev, projectType: inquiryIntent.type }));
    }
  }, [inquiryIntent]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(e.target)) {
        setIsTypeOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsTypeOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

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
      setErrorMessage('Please fill in your name, email, phone number, and project message.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message. Please try again or email us directly.');
      }

      setSubmitStatus('success');
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        projectType: '',
        message: '',
      });

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 7000);
    } catch (err) {
      console.error('Contact form submission error:', err);
      setSubmitStatus('error');
      setErrorMessage(err.message || 'Unable to send message right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`contact-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Let's Talk"
    >
      <div className="contact-section-container">
        <h2 className="contact-section-title reveal-mask">Let&apos;s Talk</h2>
        <div className="contact-form-card reveal-init reveal-delay-1">
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            <div className="contact-form-row">
              <div className="contact-input-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-input-field">
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-input-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-input-field">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row full-width">
              <div className="contact-custom-select" ref={typeDropdownRef}>
                <button
                  type="button"
                  className={`contact-select-trigger ${formData.projectType ? 'has-value' : ''} ${isTypeOpen ? 'is-open' : ''}`}
                  onClick={() => setIsTypeOpen((prev) => !prev)}
                  aria-haspopup="listbox"
                  aria-expanded={isTypeOpen}
                >
                  <span>
                    {PROJECT_TYPES.find((t) => t.value === formData.projectType)?.label || 'What kind of support are you looking for?'}
                  </span>
                  <ChevronDown size={16} className="contact-select-chevron" />
                </button>

                {isTypeOpen && (
                  <ul className="contact-select-menu" role="listbox" aria-label="What kind of support are you looking for?">
                    {PROJECT_TYPES.map((option) => (
                      <li key={option.value} role="option" aria-selected={formData.projectType === option.value}>
                        <button
                          type="button"
                          className={`contact-select-option ${formData.projectType === option.value ? 'is-selected' : ''}`}
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, projectType: option.value }));
                            setIsTypeOpen(false);
                          }}
                        >
                          {option.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="contact-form-row full-width">
              <div className="contact-input-field textarea-field">
                <textarea
                  name="message"
                  placeholder="Tell us about your business, current systems, and where tech is slowing you down..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {submitStatus === 'error' && (
              <div className="contact-alert contact-alert-error" role="alert">
                <AlertCircle size={16} className="contact-alert-icon" />
                <span>{errorMessage}</span>
              </div>
            )}

            {submitStatus === 'success' && (
              <div className="contact-alert contact-alert-success" role="status">
                <CheckCircle2 size={16} className="contact-alert-icon" />
                <span>Thank you! Your message has been sent to our team. We&apos;ll be in touch shortly.</span>
              </div>
            )}

            <button
              type="submit"
              className={`contact-submit-btn ${isSubmitting ? 'is-loading' : ''} ${submitStatus === 'success' ? 'is-success' : ''}`}
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Request Sent!' : 'Request Assessment'}
              </span>
              {isSubmitting ? (
                <Loader2 size={15} className="contact-btn-spinner" />
              ) : (
                <ArrowUpRight size={15} className="contact-btn-arrow" />
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
