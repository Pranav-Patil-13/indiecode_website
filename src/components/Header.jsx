import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Header.css';

const productsList = [
  {
    name: 'Indiecode HRMS',
    href: 'https://hrms.indiecode.in'
  },
  {
    name: 'Indiecode CRM',
    href: 'https://crm.indiecode.in'
  }
];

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

        {/* Clean Products Showcase (Right-Aligned) */}
        <nav className="desktop-nav" aria-label="In-house Products">
          <ul className="nav-menu">
            <li className="nav-item nav-products-item">
              <span className="nav-products-label">Products</span>
              <span className="nav-products-dot" aria-hidden="true" />
            </li>
            {productsList.map((prod) => (
              <li key={prod.name} className="nav-item">
                <a
                  href={prod.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link nav-product-link"
                >
                  <span>{prod.name}</span>
                  <ArrowUpRight size={14} className="nav-product-arrow" />
                </a>
              </li>
            ))}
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
          {productsList.map((prod) => (
            <li key={prod.name}>
              <a
                href={prod.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-link mobile-product-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>{prod.name}</span>
                <ArrowUpRight size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
