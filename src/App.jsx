import React, { useState } from 'react';
import HeaderLogo from './components/HeaderLogo';
import HeroSection from './components/HeroSection';
import TrustIndicators from './components/TrustIndicators';
import TestimonialsSection from './components/TestimonialsSection';
import ThankYouView from './components/ThankYouView';
import Footer from './components/Footer';

export default function App() {
  const [submittedLead, setSubmittedLead] = useState(null);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand-blue selection:text-white relative">
      
      {/* Top-Left Brand Logo (No Nav Bar links) */}
      <HeaderLogo />

      {/* Main Single Landing Page Flow */}
      {submittedLead ? (
        /* Dedicated Thank You View */
        <ThankYouView 
          leadData={submittedLead} 
          onReset={() => setSubmittedLead(null)} 
        />
      ) : (
        /* Landing Page Sections */
        <>
          {/* Section 1: Hero (Sky, Drifting Clouds, Centerpiece Lead Form) */}
          <HeroSection onFormSubmit={(data) => setSubmittedLead(data)} />

          {/* Section 2: Trust Indicators */}
          <TrustIndicators />

          {/* Section 3: Testimonials */}
          <TestimonialsSection />
        </>
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}
