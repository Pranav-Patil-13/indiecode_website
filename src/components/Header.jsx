import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

export default function Header({ onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        {/* Brand Logo */}
        <a
          href="#"
          className="brand-logo"
          aria-label="indiecode home"
          onClick={(e) => {
            if (window.location.pathname !== '/' && onNavigate) {
              e.preventDefault();
              onNavigate('/');
            }
          }}
        >
          <img src="/logo.png" alt="indiecode logo" className="brand-logo-img" />
          <span className="brand-title">indiecode technologies</span>
        </a>

        {/* Clean Positioning Label (Right-Aligned) */}
        <nav className="desktop-nav" aria-label="Positioning">
          <ul className="nav-menu">
            <li className="nav-item">
              <span className="nav-partner-title">Technology Partner</span>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="header-actions">
          <button
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li>
            <span className="nav-partner-title">Technology Partner</span>
          </li>
        </ul>
      </div>
    </header>
  );
}
