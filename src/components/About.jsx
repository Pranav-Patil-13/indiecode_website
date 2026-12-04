import React, { useState, useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle
} from 'lucide-react';
import './About.css';

const DEFAULT_PROJECT_TYPE = 'Technology Partnership';

const WHATSAPP_URL = `https://wa.me/919156367501?text=${encodeURIComponent(
  "Hi, I'd like to know more about technology partnership"
)}`;

export default function About({ inquiryIntent }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: DEFAULT_PROJECT_TYPE,
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (inquiryIntent?.type) {
      setFormData((prev) => ({ ...prev, projectType: inquiryIntent.type }));
    }
  }, [inquiryIntent]);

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
        projectType: DEFAULT_PROJECT_TYPE,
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

          <div className="contact-whatsapp-divider" aria-hidden="true">
            <span>or</span>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-whatsapp-btn"
          >
            <MessageCircle size={16} className="contact-whatsapp-icon" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
            <ArrowUpRight size={14} className="contact-whatsapp-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
