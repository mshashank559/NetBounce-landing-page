import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300">
      <header className={`w-full max-w-6xl flex items-center justify-between transition-all duration-300 rounded-full border border-white/20 shadow-2xl ${
        scrolled 
          ? 'py-2 px-6 bg-slate-950/90 backdrop-blur-xl shadow-black/40' 
          : 'py-3.5 px-7 bg-slate-900/80 backdrop-blur-lg'
      }`}>
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <img 
            src="/assets/logo.svg" 
            alt="NetBounce Placement LLC" 
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              // Fallback SVG rendering if asset file loading is delayed
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="hidden items-center font-heading font-black text-xl tracking-tight">
            <span className="text-white">NET</span>
            <span className="text-brand-blue">BOUNCE</span>
            <span className="ml-1 text-[10px] text-white/70 font-semibold tracking-widest uppercase">Placement</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#why-choose" className="text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-blue hover:after:w-full after:transition-all">
            Why Choose Us
          </a>
          <a href="#services" className="text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-blue hover:after:w-full after:transition-all">
            Services
          </a>
          <a href="#process" className="text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-blue hover:after:w-full after:transition-all">
            Process
          </a>
          <a href="#testimonials" className="text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-blue hover:after:w-full after:transition-all">
            Success Stories
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-4">
          <a 
            href="#lead-form" 
            className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-blue to-blue-600 text-white font-bold text-sm shadow-glow hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-4 right-4 bg-slate-900/95 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-center z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <a 
            href="#why-choose" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-semibold text-slate-200 hover:text-white py-2"
          >
            Why Choose Us
          </a>
          <a 
            href="#services" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-semibold text-slate-200 hover:text-white py-2"
          >
            Services
          </a>
          <a 
            href="#process" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-semibold text-slate-200 hover:text-white py-2"
          >
            Process
          </a>
          <a 
            href="#testimonials" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-semibold text-slate-200 hover:text-white py-2"
          >
            Success Stories
          </a>
          <a 
            href="#lead-form" 
            onClick={() => setMobileMenuOpen(false)}
            className="w-full mt-2 py-3 rounded-full bg-brand-blue text-white font-bold text-center shadow-lg"
          >
            Get Started Now
          </a>
        </div>
      )}
    </div>
  );
}
