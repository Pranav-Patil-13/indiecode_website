import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhoWeAre from './components/WhoWeAre';
import Solutions from './components/Solutions';
import Industries from './components/Industries';
import Process from './components/Process';
import About from './components/About';
import PartnershipModel from './components/PartnershipModel';
import ProductEcosystem from './components/ProductEcosystem';
import ScopeMatrix from './components/ScopeMatrix';
import PartnerFAQ from './components/PartnerFAQ';
import OurWork from './components/OurWork';
import BookingSection from './components/BookingSection';
import Feedbacks from './components/Feedbacks';
import Footer from './components/Footer';
import { TrialModal, FloatingTrialCta } from './components/TrialModal';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import CaseStudy from './pages/CaseStudy';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    return window.location.pathname.toLowerCase();
  });
  const [inquiryIntent, setInquiryIntent] = useState({ type: '', nonce: 0 });
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname.toLowerCase());
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setCurrentPath(path.toLowerCase());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenContact = (selectedType = '') => {
    if (typeof selectedType === 'string' && selectedType) {
      setInquiryIntent({ type: selectedType, nonce: Date.now() });
    }
    const scrollToForm = () => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    if (currentPath !== '/' && currentPath !== '') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      setTimeout(scrollToForm, 100);
    } else {
      scrollToForm();
    }
  };

  // Check if current route is a Case Study (/work/:slug)
  if (currentPath.startsWith('/work/')) {
    const slug = currentPath.replace(/^\/work\//, '').replace(/\/$/, '');
    return (
      <div className="app-root">
        <CaseStudy
          slug={slug}
          onOpenContact={handleOpenContact}
          onNavigate={navigate}
        />
      </div>
    );
  }

  // Check if current route is Blog List (/blog)
  if (currentPath === '/blog' || currentPath === '/blog/') {
    return (
      <div className="app-root">
        <BlogList 
          onOpenContact={handleOpenContact} 
          onNavigate={navigate} 
        />
      </div>
    );
  }

  // Check if current route is an Individual Blog Post (/blog/:slug)
  if (currentPath.startsWith('/blog/')) {
    const slug = currentPath.replace(/^\/blog\//, '').replace(/\/$/, '');
    return (
      <div className="app-root">
        <BlogPost 
          slug={slug} 
          onOpenContact={handleOpenContact} 
          onNavigate={navigate} 
        />
      </div>
    );
  }

  // Check if current route is Privacy Policy
  if (currentPath === '/privacy' || currentPath === '/privacy-policy') {
    return (
      <div className="app-root">
        <PrivacyPolicy 
          onOpenContact={handleOpenContact} 
          onNavigate={navigate} 
        />
      </div>
    );
  }

  // Check if current route is Terms & Conditions
  if (currentPath === '/terms' || currentPath === '/terms-and-conditions' || currentPath === '/terms-of-service') {
    return (
      <div className="app-root">
        <Terms 
          onOpenContact={handleOpenContact} 
          onNavigate={navigate} 
        />
      </div>
    );
  }

  // Default: Main Landing Page
  return (
    <div className="app-root">
      <Header onNavigate={navigate} />
      <main>
        <Hero onOpenContact={handleOpenContact} />
        <div className="mid-split-layout">
          <div className="mid-split-main">
            <WhoWeAre />
            <Solutions />
            <Industries />
            <Process />
          </div>
          <aside className="mid-split-aside">
            <About inquiryIntent={inquiryIntent} />
          </aside>
        </div>
        <PartnershipModel onOpenTrial={() => setIsTrialModalOpen(true)} />
        <ProductEcosystem />
        <ScopeMatrix />
        <PartnerFAQ onOpenTrial={() => setIsTrialModalOpen(true)} />
        <OurWork onNavigate={navigate} />
        <BookingSection />
        <Feedbacks />
      </main>
      <Footer onNavigate={navigate} />
      <FloatingTrialCta onOpenTrial={() => setIsTrialModalOpen(true)} />
      <TrialModal
        isOpen={isTrialModalOpen}
        onClose={() => setIsTrialModalOpen(false)}
      />
    </div>
  );
}

